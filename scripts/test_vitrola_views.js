const puppeteer = require('puppeteer-core');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,950']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 950 });

  // 1. Visit /vitrola Lab page
  await page.goto('http://localhost:3000/vitrola', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1000));

  // Change progress slider to 82% to capture the needle and bar with "Lendo sulcos..."
  await page.evaluate(() => {
    const slider = document.querySelector('input[type="range"]');
    if (slider) {
      slider.value = '82';
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      slider.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'vitrola_progress_82_percent.png'),
    fullPage: false
  });
  console.log('Captured: vitrola_progress_82_percent.png');

  // 2. Click the button to open the modal demo
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const modalBtn = buttons.find(b => b.textContent && b.textContent.includes('Modal'));
    if (modalBtn) modalBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'vitrola_modal_loader_order_processing.png'),
    fullPage: false
  });
  console.log('Captured: vitrola_modal_loader_order_processing.png');

  await browser.close();
  console.log('Done capturing additional views!');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
