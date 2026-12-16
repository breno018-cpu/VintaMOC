const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

async function testCustomShapeLoading() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 800 });

  const imgPath = 'file:///' + path.resolve('public/images/vitrola-vintamoc.png').replace(/\\/g, '/');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { margin: 0; background: #EDE6DA; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace; color: #141210; }
        .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 24px; max-width: 1100px; }
        .card { background: #ffffff; border: 2px solid #141210; border-radius: 20px; padding: 20px; display: flex; flex-direction: column; align-items: center; box-shadow: 4px 4px 0px #141210; }
        .title { font-weight: 900; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px; }
        .vitrola-box { position: relative; width: 240px; height: 240px; }
      </style>
    </head>
    <body>
      <div style="text-align: center; margin-bottom: 12px;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 900; text-transform: uppercase; letter-spacing: -0.02em;">
          CUSTOM SHAPE LOADING BAR: VITROLA VINTAMOC
        </h1>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #666;">
          A própria silhueta da vitrola é a barra de carregamento, preenchendo da esquerda para a direita.
        </p>
      </div>

      <div class="grid">
        ${[0, 25, 50, 75, 100].map(p => {
          // Bounding box of the vitrola in 500x500 is approximately:
          // Leftmost point: x = 65 (lid corner)
          // Rightmost point: x = 438 (suitcase front corner)
          // Topmost point: y = 2 (lid top)
          // Bottommost point: y = 470 (suitcase bottom corner)
          // Width of vitrola content: 438 - 65 = 373px
          // Left offset: 65px
          const fillWidth = 65 + (p / 100) * (438 - 65);

          return `
            <div class="card">
              <div class="title">Progresso: ${p}%</div>
              <div class="vitrola-box">
                <svg viewBox="0 0 500 500" width="100%" height="100%" style="overflow: visible;">
                  <defs>
                    <!-- Exact Silhouette Polygon of the Vitrola -->
                    <clipPath id="silhouetteClip-${p}">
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

                    <!-- Left-to-Right Horizontal Progress Clip Window -->
                    <clipPath id="progressWindow-${p}">
                      <rect x="0" y="0" width="${fillWidth}" height="500" />
                    </clipPath>
                  </defs>

                  <!-- ==============================================
                       1. BASE LAYER: VITROLA CONTORNO VAZIO (0% PREENCHIMENTO)
                       Fundo branco, traços pretos
                       ============================================== -->
                  <g stroke="#000000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="#ffffff">
                    <!-- Base Left -->
                    <polygon points="92,270 225,285 225,470 92,370" />
                    <!-- Speaker Grille -->
                    <polygon points="112,325 202,370 202,425 112,380" stroke-width="2.5" />
                    <g stroke-width="1.5" opacity="0.6">
                      <line x1="112" y1="340" x2="202" y2="385" />
                      <line x1="112" y1="355" x2="202" y2="400" />
                      <line x1="112" y1="370" x2="202" y2="415" />
                      <line x1="135" y1="334" x2="135" y2="390" />
                      <line x1="155" y1="344" x2="155" y2="400" />
                      <line x1="175" y1="354" x2="175" y2="410" />
                    </g>
                    <!-- Base Front -->
                    <polygon points="225,285 438,198 438,375 225,470" />
                    <rect x="330" y="338" width="16" height="12" rx="2" stroke-width="2.5" />
                    <rect x="306" y="394" width="7" height="15" rx="1.5" stroke-width="2" />
                    <rect x="364" y="368" width="7" height="15" rx="1.5" stroke-width="2" />
                    <path d="M 312 405 C 330 415, 350 400, 368 379" stroke-width="7" stroke-linecap="round" fill="none" />
                    <!-- Deck -->
                    <polygon points="92,270 225,285 438,198 305,183" />
                    <ellipse cx="230" cy="340" rx="4" ry="2.5" stroke-width="2" />
                    <ellipse cx="242" cy="335" rx="4" ry="2.5" stroke-width="2" />
                    <!-- Lid -->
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
                    <!-- Vinyl -->
                    <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" fill="#ffffff" stroke-width="3" />
                    <ellipse cx="298" cy="286" rx="124" ry="63" transform="rotate(-13 298 286)" fill="none" stroke-width="1" opacity="0.3" />
                    <ellipse cx="298" cy="286" rx="105" ry="53" transform="rotate(-13 298 286)" fill="none" stroke-width="1" opacity="0.3" />
                    <ellipse cx="298" cy="286" rx="85" ry="43" transform="rotate(-13 298 286)" fill="none" stroke-width="1" opacity="0.3" />
                    <ellipse cx="298" cy="286" rx="38" ry="20" transform="rotate(-13 298 286)" stroke-width="2" />
                    <ellipse cx="298" cy="286" rx="6" ry="3.5" transform="rotate(-13 298 286)" fill="#000000" />
                    <line x1="298" y1="286" x2="298" y2="274" stroke-width="2.5" />
                    <!-- Tonearm -->
                    <polygon points="140,285 178,260 190,270 152,295" stroke-width="3" />
                    <line x1="175" y1="272" x2="304" y2="280" stroke-width="4.5" stroke-linecap="round" />
                    <polygon points="290,275 312,277 310,289 288,287" stroke-width="2.5" />
                    <circle cx="304" cy="282" r="2.5" fill="#000000" />
                  </g>

                  <!-- ==============================================
                       2. PROGRESS FILL LAYER (PREENCHIMENTO HORIZONTAL)
                       Recortado pela silhueta da vitrola e pela janela progressWidth
                       ============================================== -->
                  ${p > 0 ? `
                    <g clip-path="url(#progressWindow-${p})">
                      <g clip-path="url(#silhouetteClip-${p})">
                        <!-- Solid Black Fill Inside the Silhouette -->
                        <rect x="0" y="0" width="500" height="500" fill="#141210" />

                        <!-- Internal Inverted Details on the Filled Side (White Lines on Black) -->
                        <g stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">
                          <!-- Internal seams -->
                          <line x1="225" y1="285" x2="225" y2="470" />
                          <line x1="92" y1="270" x2="225" y2="285" />
                          <line x1="225" y1="285" x2="438" y2="198" />
                          <line x1="102" y1="78" x2="92" y2="270" />
                          <line x1="102" y1="78" x2="332" y2="2" />
                          <!-- Grille -->
                          <polygon points="112,325 202,370 202,425 112,380" stroke-width="2" />
                          <!-- Handle -->
                          <path d="M 312 405 C 330 415, 350 400, 368 379" stroke="#ffffff" stroke-width="6" stroke-linecap="round" />
                          <!-- Plaque -->
                          <polygon points="125,105 285,52 285,170 125,220" stroke-width="1.5" />
                          <!-- VINTAMOC text on black side -->
                          <g transform="rotate(-18 160 150)">
                            <text x="146" y="146" fill="#C8570F" font-size="18" font-weight="900" font-style="italic" letter-spacing="2">
                              VINTAMOC
                            </text>
                          </g>
                          <!-- Vinyl grooves in white -->
                          <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" stroke-width="2.5" />
                          <ellipse cx="298" cy="286" rx="115" ry="58" transform="rotate(-13 298 286)" stroke-width="1" opacity="0.5" />
                          <ellipse cx="298" cy="286" rx="90" ry="45" transform="rotate(-13 298 286)" stroke-width="1" opacity="0.5" />
                          <ellipse cx="298" cy="286" rx="38" ry="20" transform="rotate(-13 298 286)" fill="#C8570F" stroke="#ffffff" stroke-width="2" />
                          <!-- Tonearm in white -->
                          <line x1="175" y1="272" x2="304" y2="280" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
                          <circle cx="304" cy="282" r="3" fill="#C8570F" stroke="#ffffff" stroke-width="1.5" />
                        </g>

                        <!-- Subtle vertical dividing laser edge at fillWidth -->
                        <line x1="${fillWidth}" y1="0" x2="${fillWidth}" y2="500" stroke="#C8570F" stroke-width="3" />
                      </g>
                    </g>
                  ` : ''}

                  <!-- Outer boundary stroke for crisp silhouette border -->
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

              <!-- Quantitative Percentage Readout -->
              <div style="font-size: 13px; font-weight: 900; margin-top: 10px; font-family: monospace; color: #141210;">
                ${p}% CONCLUÍDO
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join('C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55', 'test_custom_shape_loading.png') });
  console.log('Saved test_custom_shape_loading.png');
  await browser.close();
}

testCustomShapeLoading().catch(console.error);
