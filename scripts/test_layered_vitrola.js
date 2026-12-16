const puppeteer = require('puppeteer-core');
const path = require('path');

async function testLayered() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 700, height: 700 });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { margin: 0; background: #ffffff; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: monospace; color: #141210; }
        .container { position: relative; width: 450px; height: 450px; }
        svg { width: 100%; height: 100%; }
        
        @keyframes vinyl-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .spinning-vinyl {
          transform-origin: 298px 286px;
          animation: vinyl-spin 3s linear infinite;
        }

        .stopped-vinyl {
          transform-origin: 298px 286px;
          transition: transform 1.2s cubic-bezier(0.25, 1, 0.5, 1);
        }
      </style>
    </head>
    <body>
      <div class="container">
        <svg viewBox="0 0 500 500" fill="none" stroke="#000000" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
          
          <!-- ==============================================
               1. SUITCASE BASE & OPEN LID (RETRO LINE ART)
               Style: Traço preto grosso, preenchimento branco minimalista
               ============================================== -->
          
          <!-- Suitcase Left Face -->
          <polygon points="92,270 225,285 225,470 92,370" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
          <!-- Speaker Grille on Left Face -->
          <polygon points="112,325 202,370 202,425 112,380" fill="#ffffff" stroke="#000000" stroke-width="2.5" />
          <!-- Speaker Mesh Texture Lines -->
          <g stroke="#000000" stroke-width="1.2" opacity="0.8">
            <line x1="112" y1="340" x2="202" y2="385" />
            <line x1="112" y1="355" x2="202" y2="400" />
            <line x1="112" y1="370" x2="202" y2="415" />
            <line x1="130" y1="334" x2="130" y2="390" />
            <line x1="150" y1="344" x2="150" y2="400" />
            <line x1="170" y1="354" x2="170" y2="410" />
            <line x1="190" y1="364" x2="190" y2="420" />
          </g>

          <!-- Suitcase Front Face -->
          <polygon points="225,285 438,198 438,375 225,470" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
          <!-- Carrying Handle on Front Face -->
          <g fill="#000000" stroke="#000000">
            <!-- Left Bracket -->
            <rect x="306" y="394" width="7" height="15" rx="1.5" fill="#ffffff" stroke="#000000" stroke-width="2" />
            <!-- Right Bracket -->
            <rect x="364" y="368" width="7" height="15" rx="1.5" fill="#ffffff" stroke="#000000" stroke-width="2" />
            <!-- Handle Grip -->
            <path d="M 312 405 C 330 415, 350 400, 368 379" stroke="#000000" stroke-width="8" stroke-linecap="round" fill="none" />
          </g>
          <!-- Front Latches / Locks -->
          <rect x="330" y="338" width="16" height="12" rx="2" fill="#ffffff" stroke="#000000" stroke-width="2" />

          <!-- Top Deck Plane (Surface where turntable rests) -->
          <polygon points="92,270 225,285 438,198 305,183" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
          
          <!-- 2 Control Knobs on Deck -->
          <ellipse cx="230" cy="340" rx="4" ry="2.5" fill="#ffffff" stroke="#000000" stroke-width="2" />
          <ellipse cx="242" cy="335" rx="4" ry="2.5" fill="#ffffff" stroke="#000000" stroke-width="2" />

          <!-- Open Lid Outer Shell -->
          <polygon points="92,270 102,78 332,2 332,188" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
          <!-- Lid Thickness Left -->
          <polygon points="102,78 65,125 92,270 92,270" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
          <!-- Lid Thickness Top -->
          <polygon points="102,78 65,125 295,48 332,2" fill="#ffffff" stroke="#000000" stroke-width="3.5" />
          <!-- Lid Outer Clasp -->
          <rect x="210" y="24" width="16" height="10" rx="2" fill="#000000" stroke="#000000" stroke-width="2" />

          <!-- Lid Inner Bezel -->
          <polygon points="125,105 285,52 285,170 125,220" fill="#ffffff" stroke="#000000" stroke-width="2" />
          <!-- Plaque with VINTAMOC Brand Name -->
          <polygon points="135,115 265,72 265,160 135,200" fill="#000000" stroke="#000000" stroke-width="2" />
          <g transform="rotate(-18 160 150)">
            <text x="146" y="146" fill="#ffffff" font-size="18" font-weight="900" font-style="italic" letter-spacing="2">
              VINTAMOC
            </text>
          </g>

          <!-- ==============================================
               2. THE ROTATING VINYL RECORD (LAYER 2)
               This layer rotates smoothly clockwise while loading!
               ============================================== -->
          <g class="spinning-vinyl">
            <!-- Vinyl Outer Edge in Perspective: transform ellipse -->
            <!-- Base Vinyl Body -->
            <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" fill="#000000" stroke="#000000" stroke-width="2" />

            <!-- Concentric Sound Grooves (Sulcos) -->
            <ellipse cx="298" cy="286" rx="126" ry="64" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.35" />
            <ellipse cx="298" cy="286" rx="114" ry="58" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.45" />
            <ellipse cx="298" cy="286" rx="100" ry="50" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.5" />
            <ellipse cx="298" cy="286" rx="86" ry="43" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />
            <ellipse cx="298" cy="286" rx="72" ry="36" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />
            <ellipse cx="298" cy="286" rx="58" ry="29" transform="rotate(-13 298 286)" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.5" />

            <!-- Progress Ring on the Vinyl Record:
                 As progress advances 0 -> 100%, an arc fills along the vinyl groove! -->
            <ellipse
              cx="298"
              cy="286"
              rx="132"
              ry="67"
              transform="rotate(-13 298 286)"
              fill="none"
              stroke="#C8570F"
              stroke-width="4.5"
              stroke-dasharray="640"
              stroke-dashoffset="192"
              stroke-linecap="round"
            />

            <!-- Center Vinyl Label (Selo Central Branco com Furo) -->
            <ellipse cx="298" cy="286" rx="38" ry="20" transform="rotate(-13 298 286)" fill="#ffffff" stroke="#000000" stroke-width="2" />
            <!-- Spindle Hole -->
            <ellipse cx="298" cy="286" rx="6" ry="3.5" transform="rotate(-13 298 286)" fill="#000000" />
            <line x1="298" y1="286" x2="298" y2="274" stroke="#000000" stroke-width="2.5" />
          </g>

          <!-- ==============================================
               3. THE STATIONARY TONEARM & NEEDLE (LAYER 3)
               Resting on top of the spinning vinyl record!
               ============================================== -->
          <g>
            <!-- Tonearm Pivot Base Block -->
            <polygon points="140,285 178,260 190,270 152,295" fill="#ffffff" stroke="#000000" stroke-width="3" />
            <ellipse cx="165" cy="278" rx="8" ry="5" fill="#ffffff" stroke="#000000" stroke-width="2" />

            <!-- Tonearm Metallic Tube -->
            <line x1="175" y1="272" x2="304" y2="280" stroke="#000000" stroke-width="4" stroke-linecap="round" />
            <line x1="175" y1="272" x2="304" y2="280" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" />

            <!-- Headshell & Cartridge (Cápsula fonográfica) -->
            <polygon points="290,275 312,277 310,289 288,287" fill="#ffffff" stroke="#000000" stroke-width="2.5" />
            <!-- Needle Tip Contact Point -->
            <circle cx="304" cy="282" r="2.5" fill="#000000" />
          </g>

        </svg>
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join('C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55', 'test_layered_vitrola.png') });
  console.log('Saved test_layered_vitrola.png');
  await browser.close();
}

testLayered().catch(console.error);
