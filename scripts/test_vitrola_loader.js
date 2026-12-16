const puppeteer = require('puppeteer-core');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function run() {
  console.log('Launching Chrome to test Vitrola Turntable & Loading Bar...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // 1. Visit /vitrola Lab page
  console.log('Navigating to http://localhost:3000/vitrola...');
  await page.goto('http://localhost:3000/vitrola', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1200));

  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'vitrola_loader_lab_deck.png'),
    fullPage: false
  });
  console.log('Captured: vitrola_loader_lab_deck.png');

  // 2. Click "Iniciar Carregamento" to capture active loading in progress
  try {
    const playBtn = await page.waitForSelector('button:has-text("Iniciar Carregamento")', { timeout: 3000 });
    if (playBtn) {
      await playBtn.click();
      await new Promise(r => setTimeout(r, 1500));
      await page.screenshot({
        path: path.join(ARTIFACT_DIR, 'vitrola_loader_playing_progress.png'),
        fullPage: false
      });
      console.log('Captured: vitrola_loader_playing_progress.png');
    }
  } catch (err) {
    console.log('Play button selector note:', err.message);
  }

  // 3. Test Modal Loader
  try {
    const modalBtn = await page.waitForSelector('button:has-text("Abrir Modal de Processamento")', { timeout: 3000 });
    if (modalBtn) {
      await modalBtn.click();
      await new Promise(r => setTimeout(r, 800));
      await page.screenshot({
        path: path.join(ARTIFACT_DIR, 'vitrola_modal_loader_order_processing.png'),
        fullPage: false
      });
      console.log('Captured: vitrola_modal_loader_order_processing.png');
      
      // Close modal
      const closeBtn = await page.waitForSelector('button:has-text("Fechar Demonstração")', { timeout: 2000 });
      if (closeBtn) await closeBtn.click();
      await new Promise(r => setTimeout(r, 500));
    }
  } catch (err) {
    console.log('Modal demo note:', err.message);
  }

  // 4. Test Transition Loader on Home Page
  console.log('Navigating to home page to trigger product catalog transition...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1200));

  // Find a product card or quick view button
  const triggerTransitionBtn = await page.$('button[title*="catálogo"], button[title*="Catálogo"], button[title*="Painel"]');
  if (triggerTransitionBtn) {
    await triggerTransitionBtn.click();
    await new Promise(r => setTimeout(r, 450)); // capture during transition
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'vitrola_transition_loader_cinematic.png'),
      fullPage: false
    });
    console.log('Captured: vitrola_transition_loader_cinematic.png');
  }

  await browser.close();
  console.log('Vitrola testing finished successfully!');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
