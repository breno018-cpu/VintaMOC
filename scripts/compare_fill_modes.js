const puppeteer = require('puppeteer-core');
const path = require('path');

async function compareFillModes() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 700 });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { margin: 0; background: #EDE6DA; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: monospace; }
        .row { display: flex; gap: 40px; margin-top: 20px; }
        .card { background: #ffffff; border: 2px solid #141210; border-radius: 20px; padding: 24px; display: flex; flex-direction: column; align-items: center; }
        .title { font-weight: bold; margin-bottom: 12px; }
      </style>
    </head>
    <body>
      <h2>Comparação de Preenchimento a 50%</h2>
      <div class="row">
        
        <!-- Mode A: Pure Solid Black Silhouette (No internal lines on filled side) -->
        <div class="card">
          <div class="title">Modo A: Silhueta Preto Sólido Puro</div>
          <svg viewBox="0 0 500 500" width="280" height="280">
            <defs>
              <clipPath id="silA">
                <polygon points="225,470 92,370 92,270 65,125 295,48 332,2 332,188 438,198 438,375 225,470" />
              </clipPath>
              <clipPath id="clip50A">
                <rect x="0" y="0" width="251" height="500" />
              </clipPath>
            </defs>
            <!-- Empty outline base -->
            <polygon points="92,270 225,285 225,470 92,370" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="225,285 438,198 438,375 225,470" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="92,270 225,285 438,198 305,183" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="92,270 102,78 332,2 332,188" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="102,78 65,125 92,270" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="102,78 65,125 295,48 332,2" fill="none" stroke="#000" stroke-width="4" />
            <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" fill="none" stroke="#000" stroke-width="4" />
            <line x1="175" y1="272" x2="304" y2="280" stroke="#000" stroke-width="4.5" />
            <!-- Solid Black fill clipped at 50% -->
            <g clip-path="url(#clip50A)">
              <rect x="0" y="0" width="500" height="500" fill="#141210" clip-path="url(#silA)" />
              <line x1="251" y1="0" x2="251" y2="500" stroke="#000" stroke-width="4" clip-path="url(#silA)" />
            </g>
          </svg>
        </div>

        <!-- Mode B: Solid Black with Inverted White Internal Details -->
        <div class="card">
          <div class="title">Modo B: Preto Sólido com Detalhes Invertidos</div>
          <svg viewBox="0 0 500 500" width="280" height="280">
            <defs>
              <clipPath id="silB">
                <polygon points="225,470 92,370 92,270 65,125 295,48 332,2 332,188 438,198 438,375 225,470" />
              </clipPath>
              <clipPath id="clip50B">
                <rect x="0" y="0" width="251" height="500" />
              </clipPath>
            </defs>
            <!-- Empty outline base -->
            <polygon points="92,270 225,285 225,470 92,370" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="225,285 438,198 438,375 225,470" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="92,270 225,285 438,198 305,183" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="92,270 102,78 332,2 332,188" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="102,78 65,125 92,270" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="102,78 65,125 295,48 332,2" fill="none" stroke="#000" stroke-width="4" />
            <polygon points="135,115 265,72 265,160 135,200" fill="none" stroke="#000" stroke-width="2" />
            <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" fill="none" stroke="#000" stroke-width="4" />
            <line x1="175" y1="272" x2="304" y2="280" stroke="#000" stroke-width="4.5" />
            <!-- Solid Black fill clipped at 50% with inverted lines -->
            <g clip-path="url(#clip50B)">
              <rect x="0" y="0" width="500" height="500" fill="#141210" clip-path="url(#silB)" />
              <g stroke="#ffffff" stroke-width="3" fill="none" clip-path="url(#silB)">
                <line x1="225" y1="285" x2="225" y2="470" />
                <line x1="92" y1="270" x2="225" y2="285" />
                <line x1="102" y1="78" x2="92" y2="270" />
                <polygon points="112,325 202,370 202,425 112,380" stroke-width="2" />
                <polygon points="135,115 265,72 265,160 135,200" stroke-width="2" />
                <g transform="rotate(-18 160 150)">
                  <text x="146" y="146" fill="#ffffff" font-size="18" font-weight="900" font-style="italic">VINTAMOC</text>
                </g>
              </g>
              <line x1="251" y1="0" x2="251" y2="500" stroke="#C8570F" stroke-width="3" clip-path="url(#silB)" />
            </g>
          </svg>
        </div>

      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join('C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55', 'test_fill_modes_comparison.png') });
  console.log('Saved test_fill_modes_comparison.png');
  await browser.close();
}

compareFillModes().catch(console.error);
