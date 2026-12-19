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
  page.on('requestfailed', request => {
    if (request.url().includes('sitesv-images-rt')) {
      console.log('REQUEST FAILED ' + request.url() + ' :: ' + (request.failure()?.errorText || 'unknown'));
    }
  });
  page.on('response', response => {
    if (response.url().includes('sitesv-images-rt')) {
      console.log('IMAGE HTTP ' + response.status() + ' ' + response.url());
    }
  });

  const pageResponse = await page.goto(SOURCE_PAGE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  if (!pageResponse || !pageResponse.ok()) {
    throw new Error('The public Google Sites page did not load: ' + (pageResponse?.status() ?? 'no response'));
  }
  await page.waitForTimeout(2500);
  console.log('Opened source page: ' + page.url());

  const pageData = await page.evaluate(() => {
    const anchors = [...document.querySelectorAll('a')];
    const imageAnchors = anchors.filter(a => a.href.includes('sitesv-images-rt'));
    const cards = imageAnchors.map((a, index) => {
      let title = '';
      let titleAnchor = a.nextElementSibling?.querySelector?.('a');
      if (!titleAnchor && a.nextElementSibling?.matches?.('a')) titleAnchor = a.nextElementSibling;
      if (titleAnchor) title = titleAnchor.innerText.trim();
      if (!title) {
        const nearby = anchors.slice(anchors.indexOf(a) + 1).find(x =>
          !x.href.includes('sitesv-images-rt') && x.innerText.trim() &&
          x.innerText.trim() !== 'Image');
        title = nearby?.innerText.trim() || '';
      }
      return {
        title, url: a.href,
        imageHtml: a.innerHTML.slice(0, 400),
        parentHtml: a.parentElement?.outerHTML.slice(0, 1400) || '',
        index
      };
    });
    return {
      imageCount: imageAnchors.length,
      imgElements: [...document.images].slice(0, 12).map(img => ({
        src: img.src, currentSrc: img.currentSrc, alt: img.alt,
        width: img.naturalWidth, height: img.naturalHeight
      })),
      firstAnchors: anchors.slice(0, 30).map(a => ({
        text: a.innerText.trim().slice(0, 90), href: a.href
      })),
      cards
    };
  });

  console.log('SOURCE IMAGE LINKS FOUND: ' + pageData.imageCount);
  console.log('SOURCE IMG ELEMENTS: ' + JSON.stringify(pageData.imgElements));
  console.log('FIRST SOURCE ANCHORS: ' + JSON.stringify(pageData.firstAnchors));
  console.log('FIRST CARD RELATIONSHIPS: ' + JSON.stringify(pageData.cards.slice(0, 8).map(c => ({
    title:c.title,url:c.url,parentHtml:c.parentHtml
  }))));

  // Match every original page cover to a catalogue title. The source HTML orders
  // each image anchor immediately before its corresponding game link.
  const normalized = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const source = await fs.readFile(SCRIPT_PATH, 'utf8');
  const groupsBlock = source.match(/const sourceGroups = \{([\s\S]*?)\n\};/);
  if (!groupsBlock) throw new Error('Could not read sourceGroups from script.js');
  const titleSet = new Set();
  for (const group of groupsBlock[1].matchAll(/^\s*"[^"]+": `([\s\S]*?)`\s*,?\s*$/gm)) {
    for (const title of group[1].split('|').map(x => x.trim()).filter(Boolean)) titleSet.add(title);
  }
  const titleByNormalized = new Map([...titleSet].map(title => [normalized(title), title]));
  const discovered = [];
  for (const card of pageData.cards) {
    const catalogueTitle = titleByNormalized.get(normalized(card.title));
    if (catalogueTitle && card.url) discovered.push({title:catalogueTitle,url:card.url});
  }
  // Keep any existing mapped titles if source DOM text matching did not recognize
  // their label; they are still valid source card image records.
  const oldBlock = source.match(/const originalCovers = \{([\s\S]*?)\n\};/);
  if (oldBlock) {
    for (const match of oldBlock[1].matchAll(/^\s*"([^"]+)":\s*"(https?:\/\/[^"]+)"\s*,?\s*$/gm)) {
      if (!discovered.some(item => item.title === match[1])) discovered.push({title:match[1],url:match[2]});
    }
  }
  console.log('MATCHED GAME COVER LINKS: ' + discovered.length + ' / ' + titleSet.size);
  const allEntries = discovered;

  const saved = new Map();
  for (const item of allEntries) {
    try {
      const response = await context.request.get(item.url, {
        timeout: 30000,
        headers: { referer: SOURCE_PAGE, origin: 'https://sites.google.com' }
      });
      const bytes = Buffer.from(await response.body());
      const headers = response.headers();
      const extension = response.ok() ? extensionFor(headers['content-type'], bytes) : null;
      if (!extension) {
        console.log('DOWNLOAD FAILED ' + item.title + ' HTTP ' + response.status() +
          ' content-type=' + (headers['content-type'] || 'unknown'));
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

  await Promise.all(capturePromises);
  for (const probe of probes) {
    const title = byUrl.get(probe.url)?.title;
    if (saved.has(title)) continue;
    console.log((probe.ok ? 'LOADED BUT NOT CAPTURED ' : 'IMAGE REQUEST FAILED ') + title +
      ' (' + probe.width + 'x' + probe.height + ')');
  }

  if (!saved.size) throw new Error('Zero image files downloaded. Refusing to deploy.');
  if (saved.size < titleSet.size * 0.85) {
    throw new Error('Only ' + saved.size + ' of ' + titleSet.size + ' catalogue covers downloaded; refusing to publish an incomplete image set.');
  }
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
