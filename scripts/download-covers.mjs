import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const SOURCE_PAGE = 'https://sites.google.com/view/gongdigigong/home?read_current=1';
const OUTPUT_DIR = path.join(process.cwd(), 'images', 'covers');
const SCRIPT_PATH = path.join(process.cwd(), 'script.js');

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
  return value.toLowerCase().normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 90) || 'cover';
}

const source = await fs.readFile(SCRIPT_PATH, 'utf8');
const block = source.match(/const originalCovers = \{([\s\S]*?)\n\};/);
if (!block) throw new Error('Could not find originalCovers map in script.js');
const entries = [...block[1].matchAll(/^\s*"([^"]+)":\s*"(https?:\/\/[^"]+)"\s*,?\s*$/gm)]
  .map(match => ({ title: match[1], url: match[2] }));
if (!entries.length) throw new Error('No source cover URLs were found.');

await fs.mkdir(OUTPUT_DIR, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();
  const byUrl = new Map(entries.map(item => [item.url, item]));
  const saved = new Map();
  const capturePromises = [];

  page.on('response', response => {
    const request = response.request();
    let firstRequest = request;
    while (firstRequest.redirectedFrom()) firstRequest = firstRequest.redirectedFrom();
    const item = byUrl.get(firstRequest.url());
    if (!item || !response.ok()) return;
    const promise = (async () => {
      const headers = await response.allHeaders();
      const bytes = Buffer.from(await response.body());
      const extension = extensionFor(headers['content-type'], bytes);
      if (!extension) {
        console.log('IGNORED non-image for ' + item.title + ': ' + (headers['content-type'] || 'unknown'));
        return;
      }
      const filename = slugify(item.title) + '.' + extension;
      await fs.writeFile(path.join(OUTPUT_DIR, filename), bytes);
      saved.set(item.title, 'images/covers/' + filename);
      console.log('SAVED ' + item.title + ' (' + bytes.length + ' bytes) from ' + response.url());
    })().catch(error => console.log('CAPTURE FAILED ' + item.title + ': ' + String(error)));
    capturePromises.push(promise);
  });

  const pageResponse = await page.goto(SOURCE_PAGE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  if (!pageResponse || !pageResponse.ok()) {
    throw new Error('The public Google Sites page did not load: ' + (pageResponse?.status() ?? 'no response'));
  }
  console.log('Opened source page: ' + page.url());

  // Request each original image as an actual <img> on the Google Sites origin.
  // This preserves the normal browser referrer/redirect behavior used by the page.
  const probes = await page.evaluate(async urls => {
    const results = [];
    for (const url of urls) {
      const result = await new Promise(resolve => {
        const img = new Image();
        img.referrerPolicy = 'unsafe-url';
        img.loading = 'eager';
        img.onload = () => resolve({ url, ok: true, width: img.naturalWidth, height: img.naturalHeight });
        img.onerror = () => resolve({ url, ok: false, width: 0, height: 0 });
        img.src = url;
        document.body.appendChild(img);
      });
      results.push(result);
    }
    return results;
  }, entries.map(entry => entry.url));

  await Promise.all(capturePromises);
  for (const probe of probes) {
    const title = byUrl.get(probe.url)?.title;
    if (saved.has(title)) continue;
    console.log((probe.ok ? 'LOADED BUT NOT CAPTURED ' : 'IMAGE REQUEST FAILED ') + title +
      ' (' + probe.width + 'x' + probe.height + ')');
  }

  if (!saved.size) throw new Error('Zero image files downloaded. Refusing to deploy.');
  const nextMap = Object.fromEntries(entries.map(item => [item.title, saved.get(item.title) || item.url]));
  const replacement = 'const originalCovers = ' + JSON.stringify(nextMap, null, 2) + ';';
  const updated = source.replace(/const originalCovers = \{[\s\S]*?\n\};/, replacement);
  await fs.writeFile(SCRIPT_PATH, updated, 'utf8');
  console.log('RESULT: downloaded ' + saved.size + ' of ' + entries.length + ' image files.');
  if (saved.size !== entries.length) {
    console.log('Some images remain on the source URLs; they were not fabricated.');
  }
} finally {
  await browser.close();
}
