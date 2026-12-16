const puppeteer = require('puppeteer-core');
const path = require('path');

async function testProgressionStates() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 800 });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { margin: 0; background: #EDE6DA; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace; color: #141210; }
        .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 24px; max-width: 1100px; }
        .card { background: #ffffff; border: 1.5px solid #141210; border-radius: 20px; padding: 20px; display: flex; flex-direction: column; align-items: center; box-shadow: 4px 4px 0px #141210; }
        .title { font-weight: 900; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px; }
        .vitrola-svg { width: 260px; height: 260px; }
      </style>
    </head>
    <body>
      <div style="text-align: center; margin-bottom: 8px;">
        <h1 style="margin: 0; font-size: 22px; font-weight: 900; text-transform: uppercase;">Barra de Carregamento Vitrola VintaMOC</h1>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #666;">Ilustração original retro minimalista com progresso no vinil</p>
      </div>

      <div class="grid">
        ${[15, 50, 85, 100].map(p => `
          <div class="card">
            <div class="title">Progresso: ${p}% ${p === 100 ? '✓ CONCLUÍDO' : ''}</div>
            <div class="vitrola-svg">
              <svg viewBox="0 0 500 500" fill="none" stroke="#000000" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                <!-- Suitcase Left Face -->
                <polygon points="92,270 225,285 225,470 92,370" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
                <polygon points="112,325 202,370 202,425 112,380" fill="#ffffff" stroke="#000000" stroke-width="2.5" />
                <!-- Mesh -->
                <g stroke="#000000" stroke-width="1.2" opacity="0.7">
                  <line x1="112" y1="340" x2="202" y2="385" />
                  <line x1="112" y1="355" x2="202" y2="400" />
                  <line x1="112" y1="370" x2="202" y2="415" />
                  <line x1="135" y1="334" x2="135" y2="390" />
                  <line x1="155" y1="344" x2="155" y2="400" />
                  <line x1="175" y1="354" x2="175" y2="410" />
                </g>

                <!-- Front Face -->
                <polygon points="225,285 438,198 438,375 225,470" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
                <!-- Handle -->
                <rect x="306" y="394" width="7" height="15" rx="1.5" fill="#ffffff" stroke="#000000" stroke-width="2" />
                <rect x="364" y="368" width="7" height="15" rx="1.5" fill="#ffffff" stroke="#000000" stroke-width="2" />
                <path d="M 312 405 C 330 415, 350 400, 368 379" stroke="#000000" stroke-width="7" stroke-linecap="round" fill="none" />
                <rect x="330" y="338" width="16" height="12" rx="2" fill="#ffffff" stroke="#000000" stroke-width="2" />

                <!-- Deck Plane -->
                <polygon points="92,270 225,285 438,198 305,183" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
                <ellipse cx="230" cy="340" rx="4" ry="2.5" fill="#ffffff" stroke="#000000" stroke-width="2" />
                <ellipse cx="242" cy="335" rx="4" ry="2.5" fill="#ffffff" stroke="#000000" stroke-width="2" />

                <!-- Lid -->
                <polygon points="92,270 102,78 332,2 332,188" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
                <polygon points="102,78 65,125 92,270" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
                <polygon points="102,78 65,125 295,48 332,2" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
                <rect x="210" y="24" width="16" height="10" rx="2" fill="#000000" />
                
                <polygon points="125,105 285,52 285,170 125,220" fill="#ffffff" stroke="#000000" stroke-width="2" />
                <polygon points="135,115 265,72 265,160 135,200" fill="#000000" />
                <g transform="rotate(-18 160 150)">
                  <text x="146" y="146" fill="#ffffff" font-size="18" font-weight="900" font-style="italic" letter-spacing="2">
                    VINTAMOC
                  </text>
                </g>

                <!-- ROTATING VINYL DISC WITH PROGRESS ARC -->
                <g style="transform-origin: 298px 286px; transform: rotate(${p * 3.6}deg);">
                  <!-- Base Black Vinyl -->
                  <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" fill="#000000" stroke="#000000" stroke-width="2" />

                  <!-- Concentric Grooves -->
                  <ellipse cx="298" cy="286" rx="124" ry="63" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.3" />
                  <ellipse cx="298" cy="286" rx="105" ry="53" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />
                  <ellipse cx="298" cy="286" rx="85" ry="43" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />
                  <ellipse cx="298" cy="286" rx="65" ry="33" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />

                  <!-- THE PROGRESS ARC ON THE VINYL (Perimeter ellipse perimeter ~ 660) -->
                  <ellipse
                    cx="298"
                    cy="286"
                    rx="132"
                    ry="67"
                    transform="rotate(-13 298 286)"
                    fill="none"
                    stroke="#C8570F"
                    stroke-width="5"
                    stroke-linecap="round"
                    stroke-dasharray="660"
                    stroke-dashoffset="${660 * (1 - p / 100)}"
                  />

                  <!-- Center Vinyl Label -->
                  <ellipse cx="298" cy="286" rx="38" ry="20" transform="rotate(-13 298 286)" fill="${p === 100 ? '#C8570F' : '#ffffff'}" stroke="#000000" stroke-width="2" />
                  <ellipse cx="298" cy="286" rx="6" ry="3.5" transform="rotate(-13 298 286)" fill="${p === 100 ? '#ffffff' : '#000000'}" />
                  <line x1="298" y1="286" x2="298" y2="274" stroke="${p === 100 ? '#ffffff' : '#000000'}" stroke-width="2.5" />
                </g>

                <!-- STATIONARY TONEARM (ON TOP OF VINYL) -->
                <polygon points="140,285 178,260 190,270 152,295" fill="#ffffff" stroke="#000000" stroke-width="3" />
                <ellipse cx="165" cy="278" rx="8" ry="5" fill="#ffffff" stroke="#000000" stroke-width="2" />
                <line x1="175" y1="272" x2="304" y2="280" stroke="#000000" stroke-width="4.5" stroke-linecap="round" />
                <line x1="175" y1="272" x2="304" y2="280" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />
                <polygon points="290,275 312,277 310,289 288,287" fill="#ffffff" stroke="#000000" stroke-width="2.5" />
                <circle cx="304" cy="282" r="2.5" fill="#000000" />
                
                ${p === 100 ? `
                  <!-- Discrete Completion Badge -->
                  <g transform="translate(400, 100)">
                    <circle cx="0" cy="0" r="16" fill="#141210" stroke="#ffffff" stroke-width="2" />
                    <path d="M -6 -1 L -2 4 L 7 -5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                  </g>
                ` : ''}
              </svg>
            </div>

            <!-- Integrated Minimalist Progress Bar -->
            <div style="width: 100%; margin-top: 12px;">
              <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: 900; margin-bottom: 4px;">
                <span>${p === 100 ? 'CONCLUÍDO' : 'CARREGANDO'}</span>
                <span style="color: #C8570F;">${p}%</span>
              </div>
              <div style="width: 100%; height: 6px; background: #e5e5e5; border: 1px solid #141210; border-radius: 999px; overflow: hidden; position: relative;">
                <div style="height: 100%; width: ${p}%; background: #C8570F; border-radius: 999px;"></div>
              </div>
            </div>

          </div>
        `).join('')}
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join('C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55', 'test_progression_states.png') });
  console.log('Saved test_progression_states.png');
  await browser.close();
}

testProgressionStates().catch(console.error);
