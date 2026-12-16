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
  await new Promise(r => setTimeout(r, 1200));

  const artifactDir = 'C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55';

  // Screenshot 1: Hero / Top Bar with orange accents
  await page.screenshot({ path: path.join(artifactDir, 'vintamoc_orange_hero_view.png') });
  console.log('Saved vintamoc_orange_hero_view.png');

  // Scroll to catalog section
  await page.evaluate(() => {
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(artifactDir, 'vintamoc_orange_catalog_view.png') });
  console.log('Saved vintamoc_orange_catalog_view.png');

  // Click on the first product article card to open the modal
  const articles = await page.$$('article');
  console.log(`Found ${articles.length} product articles`);
  if (articles.length > 0) {
    await articles[0].click();
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(artifactDir, 'vintamoc_orange_modal_view.png') });
    console.log('Saved vintamoc_orange_modal_view.png');
  }

  await browser.close();
  console.log('Finished capturing screenshots.');
})();
