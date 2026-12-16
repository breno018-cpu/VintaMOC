const puppeteer = require('puppeteer-core');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55';

async function capture() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 950 });

  // 1. Visit /vitrola
  await page.goto('http://localhost:3000/vitrola', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1000));

  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'custom_shape_loading_deck_live.png'),
    fullPage: false
  });
  console.log('Saved custom_shape_loading_deck_live.png');

  // 2. Set slider to 65% to capture dynamic fill
  await page.evaluate(() => {
    const slider = document.querySelector('input[type="range"]');
    if (slider) {
      slider.value = '65';
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      slider.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'custom_shape_loading_at_65_percent.png'),
    fullPage: false
  });
  console.log('Saved custom_shape_loading_at_65_percent.png');

  // 3. Trigger transition loader on homepage
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1000));

  const transitionBtn = await page.$('button[title*="catálogo"], button[title*="Catálogo"], button[title*="Painel"]');
  if (transitionBtn) {
    await transitionBtn.click();
    await new Promise(r => setTimeout(r, 450));
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'custom_shape_transition_cinematic.png'),
      fullPage: false
    });
    console.log('Saved custom_shape_transition_cinematic.png');
  }

  await browser.close();
  console.log('Done capturing live custom shape loader!');
}

capture().catch(console.error);
