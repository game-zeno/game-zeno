import { chromium } from 'playwright';

const SITE = 'https://mackhenri67.github.io/game-zeno/';
const EXPECTED_GAMES = 420;

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
  const response = await page.goto(SITE, { waitUntil: 'domcontentloaded', timeout: 90000 });
  if (!response || !response.ok()) {
    throw new Error('Live site did not load: HTTP ' + (response?.status() ?? 'no response'));
  }

  await page.waitForSelector('#catalogueTabs [data-group="ALL GAMES"]', { timeout: 30000 });
  await page.locator('#catalogueTabs [data-group="ALL GAMES"]').click();
  await page.waitForFunction(() => document.querySelectorAll('#catalogueGrid .catalogue-card').length > 0);

  const catalogueResult = await page.evaluate(async expected => {
    const cards = [...document.querySelectorAll('#catalogueGrid .catalogue-card')];
    const pictures = cards.map(card => ({
      title: card.querySelector('.catalogue-game-text strong')?.textContent?.trim() || '(unknown title)',
      img: card.querySelector('img')
    }));
    for (const item of pictures) if (item.img) item.img.loading = 'eager';

    const results = await Promise.all(pictures.map(async item => {
      if (!item.img) return { title: item.title, loaded: false, reason: 'no img element' };
      try {
        await item.img.decode();
      } catch {}
      const style = getComputedStyle(item.img);
      const rect = item.img.getBoundingClientRect();
      return {
        title: item.title,
        loaded: item.img.complete && item.img.naturalWidth > 0 && item.img.naturalHeight > 0,
        src: item.img.currentSrc || item.img.src,
        width: item.img.naturalWidth,
        height: item.img.naturalHeight,
        boxWidth: Math.round(rect.width),
        boxHeight: Math.round(rect.height),
        display: style.display,
        visibility: style.visibility,
        opacity: style.opacity,
        zIndex: style.zIndex
      };
    }));
    return {
      cardCount: cards.length,
      imageElementCount: pictures.filter(x => x.img).length,
      loadedCount: results.filter(x => x.loaded).length,
      broken: results.filter(x => !x.loaded),
      noImageElement: results.filter(x => !x.src),
      unexpectedCardCount: cards.length !== expected
    };
  }, EXPECTED_GAMES);

  const featuredResult = await page.evaluate(async () => {
    const cards = [...document.querySelectorAll('#newGamesGrid .new-game-card')];
    const imgs = cards.map(card => {
      const img = card.querySelector('img.poster-image');
      if (img) img.loading = 'eager';
      return { title:card.querySelector('.new-card-info strong')?.textContent?.trim() || '(unknown title)', img };
    });
    const results = await Promise.all(imgs.map(async item => {
      if (!item.img) return { title:item.title, loaded:false, reason:'no img element' };
      try { await item.img.decode(); } catch {}
      return { title:item.title, loaded:item.img.complete && item.img.naturalWidth > 0, width:item.img.naturalWidth };
    }));
    return { cardCount:cards.length, loadedCount:results.filter(x=>x.loaded).length, broken:results.filter(x=>!x.loaded) };
  });

  console.log('LIVE URL: ' + SITE);
  console.log('CATALOGUE: ' + JSON.stringify(catalogueResult));
  console.log('FEATURED: ' + JSON.stringify(featuredResult));

  if (catalogueResult.cardCount !== EXPECTED_GAMES) {
    throw new Error('Expected ' + EXPECTED_GAMES + ' catalogue cards; found ' + catalogueResult.cardCount);
  }
  if (catalogueResult.loadedCount !== EXPECTED_GAMES) {
    throw new Error('Only ' + catalogueResult.loadedCount + ' of ' + EXPECTED_GAMES + ' catalogue covers loaded.');
  }
  if (catalogueResult.broken.some(x => x.boxWidth <= 0 || x.boxHeight <= 0 || x.display === 'none' || x.visibility === 'hidden' || Number(x.opacity) === 0)) {
    throw new Error('At least one catalogue cover is not visibly laid out.');
  }
  if (featuredResult.cardCount !== 6 || featuredResult.loadedCount !== 6) {
    throw new Error('Featured covers: ' + featuredResult.loadedCount + ' of 6 loaded.');
  }
  console.log('PASS: All ' + EXPECTED_GAMES + ' catalogue covers and all 6 featured covers loaded from the live website.');
} finally {
  await browser.close();
}
