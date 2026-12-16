const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));

  const artifactDir = 'C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55';

  // 1. Hero / Top Bar with Burnt Orange ribbon & off-white styling
  await page.screenshot({ path: path.join(artifactDir, 'vintamoc_new_palette_hero.png') });
  console.log('Saved vintamoc_new_palette_hero.png');

  // 2. Scroll to catalog
  await page.evaluate(() => {
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(artifactDir, 'vintamoc_new_palette_catalog.png') });
  console.log('Saved vintamoc_new_palette_catalog.png');

  // 3. Scroll to Look Bundle and Customer Reviews
  await page.evaluate(() => {
    window.scrollBy({ top: 900, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(artifactDir, 'vintamoc_new_palette_bundle.png') });
  console.log('Saved vintamoc_new_palette_bundle.png');

  // 4. Scroll to Footer (Charcoal #141210 + Off-white #EDE6DA + Concrete #B5AA9C)
  await page.evaluate(() => {
    const footer = document.getElementById('wf-footer');
    if (footer) footer.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(artifactDir, 'vintamoc_new_palette_footer.png') });
  console.log('Saved vintamoc_new_palette_footer.png');

  // 5. Open Modal to verify interior look
  await page.evaluate(() => {
    const firstArticle = document.querySelector('article');
    if (firstArticle) firstArticle.click();
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(artifactDir, 'vintamoc_new_palette_modal.png') });
  console.log('Saved vintamoc_new_palette_modal.png');

  await browser.close();
  console.log('Done capturing all new palette screenshots.');
})();
