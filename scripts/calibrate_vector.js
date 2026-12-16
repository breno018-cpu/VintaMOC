const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

async function testTrace() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 600, height: 600 });

  // Load the image with SVG overlay to calibrate path points
  const imgPath = 'file:///' + path.resolve('public/images/vitrola-vintamoc.png').replace(/\\/g, '/');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { margin: 0; background: #141210; display: flex; align-items: center; justify-content: center; height: 100vh; }
        .container { position: relative; width: 500px; height: 500px; }
        img { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.35; filter: invert(1); }
        svg { position: absolute; inset: 0; width: 100%; height: 100%; }
      </style>
    </head>
    <body>
      <div class="container">
        <img src="${imgPath}" />
        <svg viewBox="0 0 500 500" fill="none" stroke="#C8570F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <!-- Lid Outer Rim -->
          <path id="lid" d="M 92 270 L 102 78 L 332 2 L 332 188 Z" stroke="#C8570F" />
          <!-- Lid Thickness & Inner Bezel -->
          <path d="M 102 78 L 65 125 L 92 270" stroke="#EDE6DA" />
          <path d="M 65 125 L 295 48 L 332 2" stroke="#EDE6DA" />
          <path d="M 125 105 L 285 52 L 285 170 L 125 220 Z" stroke="#C8570F" stroke-width="2" />
          <!-- Plaque VINTAMOC -->
          <path d="M 135 115 L 265 72 L 265 160 L 135 200 Z" fill="#141210" stroke="#C8570F" stroke-width="2" />
          
          <!-- Box Base -->
          <!-- Deck plane -->
          <path id="deck" d="M 92 270 L 225 285 L 438 198 L 305 183 Z" stroke="#EDE6DA" stroke-width="3.5" />
          <!-- Left face -->
          <path id="leftFace" d="M 92 270 L 225 285 L 225 470 L 92 370 Z" stroke="#C8570F" stroke-width="3.5" />
          <!-- Front face -->
          <path id="frontFace" d="M 225 285 L 438 198 L 438 375 L 225 470 Z" stroke="#EDE6DA" stroke-width="3.5" />

          <!-- Grille on left face -->
          <path d="M 112 325 L 202 370 L 202 425 L 112 380 Z" stroke="#A89F82" stroke-width="2" />

          <!-- Handle on front face -->
          <path d="M 310 395 L 370 368 L 370 382 L 310 410 Z" fill="#C8570F" stroke="#EDE6DA" stroke-width="2" />

          <!-- Vinyl Ellipse -->
          <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" stroke="#C8570F" stroke-width="3.5" />
          <ellipse cx="298" cy="286" rx="35" ry="18" transform="rotate(-13 298 286)" stroke="#EDE6DA" stroke-width="2.5" />

          <!-- Tonearm -->
          <path d="M 145 285 L 180 260 L 180 275 L 155 292 Z" fill="#EDE6DA" stroke="#141210" />
          <path d="M 175 270 L 305 280" stroke="#EDE6DA" stroke-width="3.5" />
          <path d="M 290 275 L 310 278 L 308 288 L 288 285 Z" fill="#C8570F" stroke="#EDE6DA" stroke-width="1.5" />
        </svg>
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await page.screenshot({ path: path.join('C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55', 'test_vector_calibration.png') });
  console.log('Saved test_vector_calibration.png');
  await browser.close();
}

testTrace().catch(console.error);
