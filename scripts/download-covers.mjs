import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const SOURCE_PAGE = 'https://sites.google.com/view/gongdigigong/home?read_current=1';
const OUTPUT_DIR = path.join(process.cwd(), 'images', 'covers');
const SCRIPT_PATH = path.join(process.cwd(), 'script.js');
const CONCURRENCY = 8;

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
function distance(a, b) {
  const row = Array.from({length:b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = old;
    }
  }
  return row[b.length];
}

const source = await fs.readFile(SCRIPT_PATH, 'utf8');
const groupsBlock = source.match(/const sourceGroups = \{([\s\S]*?)\n\};/);
if (!groupsBlock) throw new Error('Could not read sourceGroups from script.js');
const titleSet = new Set();
for (const group of groupsBlock[1].matchAll(/^\s*"[^"]+": `([\s\S]*?)`\s*,?\s*$/gm)) {
  for (const title of group[1].split('|').map(x => x.trim()).filter(Boolean)) titleSet.add(title);
}
if (!titleSet.size) throw new Error('No catalogue game titles found.');
const canonicalTitles = [...titleSet];
const exactTitle = new Map(canonicalTitles.map(title => [normalize(title), title]));
const alias = new Map([
  ['acecombat7skiesuknown', 'Ace Combat 7 - Skies Unknown'],
  ['acecombat7skiesunknown', 'Ace Combat 7 - Skies Unknown']
]);
const matchTitle = text => {
  const key = normalize(text);
  if (exactTitle.has(key)) return exactTitle.get(key);
  if (alias.has(key)) return alias.get(key);
  let best = null;
  let bestScore = 0;
  for (const title of canonicalTitles) {
    const candidate = normalize(title);
    const score = 1 - distance(key, candidate) / Math.max(key.length, candidate.length, 1);
    if (score > bestScore) { best = title; bestScore = score; }
  }
  return bestScore >= 0.93 ? best : null;
};

await fs.mkdir(OUTPUT_DIR, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1200 },
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();
  const pageResponse = await page.goto(SOURCE_PAGE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  if (!pageResponse || !pageResponse.ok()) {
    throw new Error('The public Google Sites page did not load: ' + (pageResponse?.status() ?? 'no response'));
  }
  await page.waitForTimeout(2000);

  // Google Sites can lazy-load lower sections. Scroll through the whole page once.
  await page.evaluate(async () => {
    const step = Math.max(600, Math.floor(window.innerHeight * 0.75));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise(resolve => setTimeout(resolve, 80));
    }
    window.scrollTo(0, 0);
    await new Promise(resolve => setTimeout(resolve, 700));
  });

  const pageData = await page.evaluate(() => {
    const anchors = [...document.querySelectorAll('a')];
    const imageAnchors = anchors.filter(a => /sitesv-images-rt/.test(a.href));
    const cards = imageAnchors.map(a => {
      const index = anchors.indexOf(a);
      const following = anchors.slice(index + 1).find(x =>
        !/sitesv-images-rt/.test(x.href) && x.innerText.trim() &&
        !['Image', 'More Soon!', 'Coming Soon'].includes(x.innerText.trim()));
      let title = following?.innerText.trim() || '';
      let node = a;
      for (let depth = 0; depth < 5 && node && !title; depth++, node = node.parentElement) {
        const candidates = [...(node.querySelectorAll?.('a') || [])].filter(x =>
          x !== a && !/sitesv-images-rt/.test(x.href) && x.innerText.trim());
        title = candidates[0]?.innerText.trim() || '';
      }
      return { title, url: a.href };
    });
    const imgs = [...document.images].map(img => ({
      src: img.currentSrc || img.src || '',
      alt: img.alt || '',
      width: img.naturalWidth,
      height: img.naturalHeight
    }));
    return { imageCount: imageAnchors.length, cards, imgs, bodyHeight: document.body.scrollHeight };
  });

  console.log('SOURCE PAGE IMAGE LINKS: ' + pageData.imageCount);
  console.log('CATALOGUE TITLE COUNT: ' + titleSet.size);
  console.log('SOURCE IMG ELEMENT COUNT: ' + pageData.imgs.length);
  console.log('NATURALLY LOADED IMG ELEMENTS: ' + pageData.imgs.filter(x => x.width > 0).length);

  const discoveredMap = new Map();
  for (const card of pageData.cards) {
    const title = matchTitle(card.title);
    if (title && card.url && !discoveredMap.has(title)) discoveredMap.set(title, card.url);
  }
  const oldCovers = source.match(/const originalCovers = \{([\s\S]*?)\n\};/);
  if (oldCovers) {
    for (const item of oldCovers[1].matchAll(/^\s*"([^"]+)":\s*"(https?:\/\/[^"]+)"\s*,?\s*$/gm)) {
      if (!discoveredMap.has(item[1])) discoveredMap.set(item[1], item[2]);
    }
  }
  console.log('MATCHED GAME COVER LINKS: ' + discoveredMap.size + ' / ' + titleSet.size);
  console.log('UNMATCHED SOURCE LINK TITLES: ' +
    JSON.stringify(pageData.cards.filter(x => !matchTitle(x.title)).slice(0, 15).map(x => x.title)));

  const entries = [...discoveredMap].map(([title, url]) => ({title, url}));
  const saved = new Map();
  let cursor = 0;
  async function worker() {
    while (cursor < entries.length) {
      const item = entries[cursor++];
      try {
        const response = await context.request.get(item.url, {
          timeout: 45000,
          headers: {
            referer: SOURCE_PAGE,
            origin: 'https://sites.google.com',
            accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
          }
        });
        const bytes = Buffer.from(await response.body());
        const extension = response.ok() ? extensionFor(response.headers()['content-type'], bytes) : null;
        if (!extension) {
          console.log('DOWNLOAD FAILED ' + item.title + ' HTTP ' + response.status() +
            ' content-type=' + (response.headers()['content-type'] || 'unknown'));
          continue;
        }
        const filename = slugify(item.title) + '.' + extension;
        await fs.writeFile(path.join(OUTPUT_DIR, filename), bytes);
        saved.set(item.title, 'images/covers/' + filename);
        console.log('SAVED ' + item.title + ' (' + bytes.length + ' bytes)');
      } catch (error) {
        console.log('DOWNLOAD FAILED ' + item.title + ': ' + String(error));
      }
    }
  }
  await Promise.all(Array.from({length:Math.min(CONCURRENCY, entries.length)}, () => worker()));

  console.log('SAVED COVERS: ' + saved.size + ' / ' + titleSet.size);
  if (saved.size < titleSet.size * 0.85) {
    throw new Error('Only ' + saved.size + ' of ' + titleSet.size +
      ' covers downloaded. Refusing to publish an incomplete image set.');
  }

  const currentMap = oldCovers ? Object.fromEntries(
    [...oldCovers[1].matchAll(/^\s*"([^"]+)":\s*"(https?:\/\/[^"]+)"\s*,?\s*$/gm)]
      .map(item => [item[1], item[2]])
  ) : {};
  const nextMap = {};
  for (const title of canonicalTitles) {
    nextMap[title] = saved.get(title) || currentMap[title] || '';
  }
  const replacement = 'const originalCovers = ' + JSON.stringify(nextMap, null, 2) + ';';
  const updated = source.replace(/const originalCovers = \{[\s\S]*?\n\};/, replacement);
  await fs.writeFile(SCRIPT_PATH, updated, 'utf8');
  console.log('RESULT: downloaded ' + saved.size + ' image files into images/covers/.');
} finally {
  await browser.close();
}
