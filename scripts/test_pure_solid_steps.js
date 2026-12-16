const puppeteer = require('puppeteer-core');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55';

async function testPureSolidSteps() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 750 });

  const steps = [0, 25, 50, 75, 100];

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { margin: 0; background: #EDE6DA; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace; color: #141210; }
        .row { display: flex; gap: 20px; padding: 16px 24px; max-width: 1350px; }
        .card { background: #ffffff; border: 2px solid #141210; border-radius: 20px; padding: 16px 12px; display: flex; flex-direction: column; align-items: center; box-shadow: 4px 4px 0px #141210; flex: 1; }
        .badge { font-family: monospace; font-size: 13px; font-weight: 900; background: #141210; color: #EDE6DA; padding: 3px 10px; border-radius: 999px; margin-bottom: 8px; }
        .desc { font-size: 10.5px; text-align: center; color: #555; font-family: monospace; margin-top: 8px; line-height: 1.3; }
        .vitrola-box { width: 210px; height: 210px; }
      </style>
    </head>
    <body>
      <div style="text-align: center; margin-bottom: 4px;">
        <h1 style="margin: 0; font-size: 22px; font-weight: 900; text-transform: uppercase;">
          PREENCHIMENTO PRETO SÓLIDO PURO (CONFORME REQUISITO 4)
        </h1>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #555;">
          A região já carregada fica preenchida em preto sólido; a não carregada permanece branca/contorno.
        </p>
      </div>

      <div class="row">
        ${steps.map(p => {
          const xMin = 65;
          const xMax = 438;
          const fillWidth = xMin + (p / 100) * (xMax - xMin);

          return `
            <div class="card">
              <div class="badge">${p}%</div>
              <div class="vitrola-box">
                <svg viewBox="0 0 500 500" width="100%" height="100%" style="overflow: visible;">
                  <defs>
                    <clipPath id="silhouette-solid-${p}">
                      <polygon points="
                        225,470 
                        92,370 
                        92,270 
                        65,125 
                        295,48 
                        332,2 
                        332,188 
                        438,198 
                        438,375 
                        225,470
                      " />
                    </clipPath>

                    <clipPath id="progressWindow-solid-${p}">
                      <rect x="0" y="0" width="${fillWidth}" height="500" />
                    </clipPath>
                  </defs>

                  <!-- BASE UNFILLED VITROLA (WHITE BACKGROUND, BLACK OUTLINES) -->
                  <g stroke="#000000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="#ffffff">
                    <polygon points="92,270 225,285 225,470 92,370" />
                    <polygon points="112,325 202,370 202,425 112,380" stroke-width="2.5" />
                    <g stroke-width="1.4" opacity="0.7">
                      <line x1="112" y1="340" x2="202" y2="385" />
                      <line x1="112" y1="355" x2="202" y2="400" />
                      <line x1="112" y1="370" x2="202" y2="415" />
                      <line x1="135" y1="334" x2="135" y2="390" />
                      <line x1="155" y1="344" x2="155" y2="400" />
                      <line x1="175" y1="354" x2="175" y2="410" />
                    </g>
                    <polygon points="225,285 438,198 438,375 225,470" />
                    <rect x="330" y="338" width="16" height="12" rx="2" stroke-width="2.5" />
                    <rect x="306" y="394" width="7" height="15" rx="1.5" stroke-width="2" />
                    <rect x="364" y="368" width="7" height="15" rx="1.5" stroke-width="2" />
                    <path d="M 312 405 C 330 415, 350 400, 368 379" stroke-width="7" stroke-linecap="round" fill="none" />
                    <polygon points="92,270 225,285 438,198 305,183" />
                    <ellipse cx="230" cy="340" rx="4" ry="2.5" stroke-width="2" />
                    <ellipse cx="242" cy="335" rx="4" ry="2.5" stroke-width="2" />
                    <polygon points="92,270 102,78 332,2 332,188" />
                    <polygon points="102,78 65,125 92,270" />
                    <polygon points="102,78 65,125 295,48 332,2" />
                    <rect x="210" y="24" width="16" height="10" rx="2" fill="#000000" />
                    <polygon points="125,105 285,52 285,170 125,220" stroke-width="2" />
                    <polygon points="135,115 265,72 265,160 135,200" fill="#000000" />
                    <g transform="rotate(-18 160 150)">
                      <text x="146" y="146" fill="#ffffff" font-size="18" font-weight="900" font-style="italic" letter-spacing="2">
                        VINTAMOC
                      </text>
                    </g>
                    <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" fill="#ffffff" stroke-width="3" />
                    <ellipse cx="298" cy="286" rx="124" ry="63" transform="rotate(-13 298 286)" fill="none" stroke-width="1" opacity="0.3" />
                    <ellipse cx="298" cy="286" rx="105" ry="53" transform="rotate(-13 298 286)" fill="none" stroke-width="1" opacity="0.3" />
                    <ellipse cx="298" cy="286" rx="85" ry="43" transform="rotate(-13 298 286)" fill="none" stroke-width="1" opacity="0.3" />
                    <ellipse cx="298" cy="286" rx="38" ry="20" transform="rotate(-13 298 286)" stroke-width="2" />
                    <ellipse cx="298" cy="286" rx="6" ry="3.5" transform="rotate(-13 298 286)" fill="#000000" />
                    <line x1="298" y1="286" x2="298" y2="274" stroke-width="2.5" />
                    <polygon points="140,285 178,260 190,270 152,295" stroke-width="3" />
                    <line x1="175" y1="272" x2="304" y2="280" stroke-width="4.5" stroke-linecap="round" />
                    <polygon points="290,275 312,277 310,289 288,287" stroke-width="2.5" />
                    <circle cx="304" cy="282" r="2.5" fill="#000000" />
                  </g>

                  <!-- SOLID BLACK FILL CLIPPED STRICTLY TO PROGRESS WINDOW AND SILHOUETTE -->
                  ${p > 0 ? `
                    <g clip-path="url(#progressWindow-solid-${p})">
                      <!-- Pure Solid Black Fill -->
                      <rect x="0" y="0" width="500" height="500" fill="#141210" clip-path="url(#silhouette-solid-${p})" />
                      <!-- Vertical Dividing Edge -->
                      <line x1="${fillWidth}" y1="0" x2="${fillWidth}" y2="500" stroke="#141210" stroke-width="4" clip-path="url(#silhouette-solid-${p})" />
                    </g>
                  ` : ''}

                  <!-- Crisp Black Outline around the Silhouette -->
                  <polygon points="
                    225,470 
                    92,370 
                    92,270 
                    65,125 
                    295,48 
                    332,2 
                    332,188 
                    438,198 
                    438,375 
                    225,470
                  " fill="none" stroke="#000000" stroke-width="4.5" stroke-linejoin="round" />
                </svg>
              </div>
              <div class="desc">${p}% preenchido</div>
            </div>
          `;
        }).join('')}
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'custom_shape_loading_pure_solid_steps.png') });
  console.log('Saved custom_shape_loading_pure_solid_steps.png');
  await browser.close();
}

testPureSolidSteps().catch(console.error);
