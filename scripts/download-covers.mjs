import fs from 'node:fs/promises';
import path from 'node:path';

const SOURCE_PAGE = 'https://sites.google.com/view/gongdigigong/home?read_current=1';
const SOURCE_PREFIX = 'https://sites.google.com/sitesv-images-rt/';
const OUTPUT_DIR = path.join(process.cwd(), 'images', 'covers');
const SCRIPT_PATH = path.join(process.cwd(), 'script.js');

const headers = {
  'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
  'Referer': SOURCE_PAGE,
  'Origin': 'https://sites.google.com'
};

function extensionFor(contentType, bytes) {
  const type = (contentType || '').split(';')[0].trim().toLowerCase();
  if (type === 'image/webp' || (bytes.length > 12 && bytes.toString('ascii', 8, 12) === 'WEBP')) return 'webp';
  if (type === 'image/png' || (bytes[0] === 0x89 && bytes.toString('ascii', 1, 4) === 'PNG')) return 'png';
  if (type === 'image/gif' || bytes.toString('ascii', 0, 3) === 'GIF') return 'gif';
  if (type === 'image/avif' || (bytes.length > 12 && bytes.toString('ascii', 8, 12) === 'ftyp')) return 'avif';
  if (type === 'image/jpeg' || (bytes[0] === 0xff && bytes[1] === 0xd8)) return 'jpg';
  return null;
}

function slugify(value) {
  return value.toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 90) || 'cover';
}

async function fetchImage(url) {
  const candidates = [url];
  if (url.startsWith(SOURCE_PREFIX)) {
    const pathPart = url.slice(SOURCE_PREFIX.length).replace(/%3d/gi, '=');
    candidates.push('https://lh7-rt.googleusercontent.com/rd-sitesv-images-rt/' + pathPart);
    candidates.push('https://lh3-rt.googleusercontent.com/rd-sitesv-images-rt/' + pathPart);
  }
  let lastError = 'unknown error';
  for (const candidate of [...new Set(candidates)]) {
    try {
      const response = await fetch(candidate, { headers, redirect: 'follow', signal: AbortSignal.timeout(30000) });
      if (!response.ok) {
        lastError = 'HTTP ' + response.status + ' from ' + response.url;
        continue;
      }
      const contentType = response.headers.get('content-type') || '';
      const bytes = Buffer.from(await response.arrayBuffer());
      const extension = extensionFor(contentType, bytes);
      if (!extension) {
        lastError = 'not an image (' + contentType + ') from ' + response.url;
        continue;
      }
      return { bytes, extension, finalUrl: response.url };
    } catch (error) {
      lastError = String(error);
    }
  }
  throw new Error(lastError);
}

const source = await fs.readFile(SCRIPT_PATH, 'utf8');
const block = source.match(/const originalCovers = \{([\s\S]*?)\n\};/);
if (!block) throw new Error('Could not find originalCovers map in script.js');

const entries = [...block[1].matchAll(/^\s*"([^"]+)":\s*"(https?:\/\/[^"]+)"\s*,?\s*$/gm)]
  .map(match => ({ title: match[1], url: match[2] }));

if (!entries.length) {
  console.log('Cover map already points to local files; no downloads required.');
  process.exit(0);
}

await fs.mkdir(OUTPUT_DIR, { recursive: true });
const localMap = {};
const failures = [];

for (const entry of entries) {
  try {
    const image = await fetchImage(entry.url);
    const filename = slugify(entry.title) + '.' + image.extension;
    await fs.writeFile(path.join(OUTPUT_DIR, filename), image.bytes);
    localMap[entry.title] = 'images/covers/' + filename;
    console.log('DOWNLOADED ' + entry.title + ' (' + image.bytes.length + ' bytes) from ' + image.finalUrl);
  } catch (error) {
    failures.push({ title: entry.title, error: String(error) });
    console.log('FAILED ' + entry.title + ': ' + String(error));
  }
}

if (!Object.keys(localMap).length) {
  throw new Error('No cover images could be downloaded from the public Google Sites source. Refusing to publish a broken image set.');
}

const replacement = 'const originalCovers = ' + JSON.stringify(
  Object.fromEntries(entries.map(entry => [entry.title, localMap[entry.title] || entry.url])),
  null,
  2
) + ';';
const updated = source.replace(/const originalCovers = \{[\s\S]*?\n\};/, replacement);
await fs.writeFile(SCRIPT_PATH, updated, 'utf8');

console.log('Saved ' + Object.keys(localMap).length + ' of ' + entries.length + ' covers locally.');
if (failures.length) console.log('Some covers remain on their original Google Sites URLs: ' + failures.length);
