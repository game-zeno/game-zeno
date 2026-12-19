import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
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
function normalize(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

const source = await fs.readFile(SCRIPT_PATH, 'utf8');
const groupsBlock = source.match(/const sourceGroups = \{([\s\S]*?)\n\};/);
if (!groupsBlock) throw new Error('Could not read sourceGroups from script.js');
const titleSet = new Set();
for (const group of groupsBlock[1].matchAll(/^\s*"[^"]+": `([\s\S]*?)`\s*,?\s*$/gm)) {
  for (const title of group[1].split('|').map(x => x.trim()).filter(Boolean)) titleSet.add(title);
}
const titles = [...titleSet];
await fs.mkdir(OUTPUT_DIR, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1200 },
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();
  const imageResponses = new Map();
  const responseTasks = [];

  // Capture the actual bytes Chrome receives while rendering the source page.
  page.on('response', response => {
    if (response.request().resourceType() !== 'image' || !response.ok()) return;
    const task = (async () => {
      try {
        const body = Buffer.from(await response.body());
        const extension = extensionFor(response.headers()['content-type'], body);
        if (extension) imageResponses.set(response.url(), {body, extension});
      } catch {}
    })();
    responseTasks.push(task);
  });

  const pageResponse = await page.goto(SOURCE_PAGE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  if (!pageResponse || !pageResponse.ok()) {
    throw new Error('The public Google Sites page did not load: ' + (pageResponse?.status() ?? 'no response'));
  }
  await page.waitForTimeout(1500);

  // Scroll the entire source page so native lazy-loaded covers are fetched too.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += Math.max(600, innerHeight * .7)) {
      scrollTo(0, y);
      await new Promise(resolve => setTimeout(resolve, 70));
    }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(1500);

  const pageImages = await page.evaluate(gameTitles => {
    const normalize = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const aliases = new Map([
      ['acecombat7skiesuknown', 'Ace Combat 7 - Skies Unknown'],
      ['marvelsgaurdiansofthegalaxy', "Marvel's Guardians of the Galaxy"]
    ]);
    const images = [...document.images];
    return images.map((img, index) => {
      const ancestorTexts = [];
      let node = img;
      for (let depth = 0; depth < 7 && node; depth++, node = node.parentElement) {
        const text = (node.innerText || node.textContent || '').trim();
        if (text) ancestorTexts.push(text.slice(0, 1200));
      }
      const rawTexts = [img.alt || '', ...ancestorTexts];
      let title = '';
      for (const text of rawTexts) {
        const n = normalize(text);
        const alias = [...aliases].find(([sourceName]) => n.includes(sourceName));
        if (alias) { title = alias[1]; break; }
        const hits = gameTitles.filter(candidate => {
          const t = normalize(candidate);
          return t.length > 3 && n.includes(t);
        }).sort((a, b) => normalize(b).length - normalize(a).length);
        if (hits.length) { title = hits[0]; break; }
      }
      return {
        index,
        title,
        src: img.currentSrc || img.src || '',
        alt: img.alt || '',
        width: img.naturalWidth,
        height: img.naturalHeight,
        closestLink: img.closest('a')?.href || '',
        closestLinkText: img.closest('a')?.innerText?.trim() || '',
        ancestorTexts: ancestorTexts.slice(0, 3)
      };
    });
  }, titles);

  await Promise.all(responseTasks);
  console.log('CATALOGUE GAMES: ' + titles.length);
  console.log('SOURCE IMAGE ELEMENTS: ' + pageImages.length);
  console.log('IMAGE RESPONSES CAPTURED: ' + imageResponses.size);
  console.log('FIRST 15 IMAGE ELEMENTS: ' + JSON.stringify(pageImages.slice(0, 15)));
  console.log('CAPTURED IMAGE URL SAMPLES: ' + JSON.stringify([...imageResponses.keys()].slice(0, 10)));

  const saved = new Map();
  const failed = [];
  const uniqueTitles = new Set();
  for (const item of pageImages) {
    if (!item.title || !item.src || !item.width || !item.height) continue;
    if (uniqueTitles.has(item.title)) continue;
    const response = imageResponses.get(item.src);
    if (!response) {
      // Google sometimes exposes currentSrc after rewriting. Match a captured URL
      // by exact path in that case, but never fabricate a binary.
      const sourceUrl = new URL(item.src);
      const matched = [...imageResponses.entries()].find(([url]) => {
        try { const u = new URL(url); return u.pathname === sourceUrl.pathname; } catch { return false; }
      });
      if (!matched) { failed.push(item.title); continue; }
      const [, data] = matched;
      uniqueTitles.add(item.title);
      const filename = slugify(item.title) + '.' + data.extension;
      await fs.writeFile(path.join(OUTPUT_DIR, filename), data.body);
      saved.set(item.title, 'images/covers/' + filename);
      continue;
    }
    uniqueTitles.add(item.title);
    const filename = slugify(item.title) + '.' + response.extension;
    await fs.writeFile(path.join(OUTPUT_DIR, filename), response.body);
    saved.set(item.title, 'images/covers/' + filename);
  }

  console.log('DOWNLOADED GAME COVERS: ' + saved.size + ' / ' + titles.length);
  console.log('UNMATCHED GAME TITLES: ' + JSON.stringify(titles.filter(title => !saved.has(title))));
  console.log('UNMATCHED IMAGE FILES: ' + JSON.stringify(failed));
  if (saved.size < titles.length * 0.95) {
    throw new Error('Only ' + saved.size + ' of ' + titles.length +
      ' game covers were captured from the source page. Refusing to publish an incomplete image set.');
  }

  // The Google Sites thumbnail matched to Ace Combat 7 is a logo, not the game's cover.
  // Replace it with the licensed Bandai Namco cover artwork hosted on Wikimedia Commons.
  const verifiedCoverOverrides = new Map([
    ['Ace Combat 7 - Skies Unknown', 'https://upload.wikimedia.org/wikipedia/commons/6/66/ACE_COMBAT_7_SKIES_UNKNOWN_cover_art.png']
  ]);
  for (const [title, url] of verifiedCoverOverrides) {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'GameZenoCoverSync/1.0 (GitHub Actions)' }
    });
    if (!response.ok) throw new Error('Could not fetch verified cover for ' + title + ': HTTP ' + response.status);
    const body = Buffer.from(await response.arrayBuffer());
    const extension = extensionFor(response.headers.get('content-type'), body);
    if (extension !== 'png' || body.length < 40000 ||
        body.toString('ascii', 1, 4) !== 'PNG' ||
        body.readUInt32BE(16) !== 253 || body.readUInt32BE(20) !== 353) {
      throw new Error('Verified cover validation failed for ' + title);
    }
    const filename = slugify(title) + '.png';
    await fs.writeFile(path.join(OUTPUT_DIR, filename), body);
    saved.set(title, 'images/covers/' + filename);
    console.log('VERIFIED COVER OVERRIDE: ' + title + ' (' + body.length + ' bytes, 253x353 PNG)');
  }

  const coverMap = Object.fromEntries(titles.map(title => [title, saved.get(title) || '']));
  const replacement = 'const originalCovers = ' + JSON.stringify(coverMap, null, 2) + ';';
  const updated = source.replace(/const originalCovers = \{[\s\S]*?\n\};/, replacement);
  await fs.writeFile(SCRIPT_PATH, updated, 'utf8');
  console.log('RESULT: ' + saved.size + ' images are now local files in images/covers/.');
} finally {
  await browser.close();
}
