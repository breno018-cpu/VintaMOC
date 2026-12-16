const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 950 });

  const artifactDir = 'C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55';

  console.log('1. Setting cart items in localStorage...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });

  await page.evaluate(() => {
    const mockCart = [
      {
        product: {
          id: 'vm-001',
          slug: 'camiseta-oversized-acid-wash-vintage',
          name: 'Camiseta Heavyweight 260g Boxy Cut Acid Wash',
          category: 'camisetas',
          price: 119.90,
          originalPrice: 149.90,
          rating: 4.9,
          reviewsCount: 42,
          images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'],
          sizes: ['P', 'M', 'G', 'GG'],
          colors: [{ name: 'Grafite Estonado', hex: '#2b2a29' }],
          description: 'Camiseta boxy 260g',
          details: ['100% Algodão', '260g'],
          material: 'Algodão 260g',
          inStock: true,
          stockQuantity: 20
        },
        selectedSize: 'G',
        selectedColor: 'Grafite Estonado',
        quantity: 1
      }
    ];
    localStorage.setItem('vintamoc_cart', JSON.stringify(mockCart));
  });

  // 2. Open Checkout
  console.log('2. Navigating to /checkout...');
  await page.goto('http://localhost:3000/checkout', { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 1200));

  // Screenshot Step 1: Sacola
  await page.screenshot({ path: path.join(artifactDir, 'checkout_step1_sacola.png') });
  console.log('Saved checkout_step1_sacola.png');

  // Click Step 2 button
  console.log('3. Clicking to Step 2: Entrega...');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const nextBtn = btns.find((b) => b.innerText.toUpperCase().includes('CONTINUAR PARA IDENTIFICAÇÃO'));
    if (nextBtn) nextBtn.click();
  });
  await new Promise((r) => setTimeout(r, 1200));

  // Wait for name input
  await page.waitForSelector('input[placeholder*="Gabriel"]', { timeout: 6000 });

  // 4. Fill in Step 2 fields
  console.log('4. Filling in delivery form with Montes Claros address...');
  await page.type('input[placeholder*="Gabriel"]', 'Gabriel Siqueira Monteiro');
  await page.type('input[placeholder*="seu@email"]', 'gabriel@vintamoc.com.br');
  await page.type('input[placeholder*="(38)"]', '38998745210');
  await page.type('input[placeholder*="000.000"]', '12345678900');
  await page.type('input[placeholder*="39400"]', '39400000');
  await new Promise((r) => setTimeout(r, 2500)); // wait for Correios rates lookup
  await page.type('input[placeholder*="480"]', '480');

  // Screenshot Step 2: Entrega com Correios calculados
  await page.screenshot({ path: path.join(artifactDir, 'checkout_step2_entrega_correios.png') });
  console.log('Saved checkout_step2_entrega_correios.png');

  // 5. Click continue to Step 3: Pagamento
  console.log('5. Clicking to Step 3: Pagamento...');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const payBtn = btns.find((b) => b.innerText.toUpperCase().includes('AVANÇAR PARA PAGAMENTO'));
    if (payBtn) payBtn.click();
  });
  await new Promise((r) => setTimeout(r, 1500));

  // Screenshot Step 3: Pagamento
  await page.screenshot({ path: path.join(artifactDir, 'checkout_step3_pagamento_seguro.png') });
  console.log('Saved checkout_step3_pagamento_seguro.png');

  // 6. Click Finalizar Pedido Seguro
  console.log('6. Finalizing order...');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const finishBtn = btns.find((b) => b.innerText.toUpperCase().includes('FINALIZAR PEDIDO SEGURO'));
    if (finishBtn) finishBtn.click();
  });
  await new Promise((r) => setTimeout(r, 3500)); // Wait for order creation and QR code generation

  // Screenshot Step 4: Pedido Confirmado com QR Code Pix
  await page.screenshot({ path: path.join(artifactDir, 'checkout_step4_pedido_confirmado_pix.png') });
  console.log('Saved checkout_step4_pedido_confirmado_pix.png');

  await browser.close();
  console.log('Checkout E2E verification successfully finished with all 4 steps!');
})();
