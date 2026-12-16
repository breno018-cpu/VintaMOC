const puppeteer = require('puppeteer-core');
const path = require('path');

async function testFullShapeLoader() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 750, height: 750 });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { margin: 0; background: #141210; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: monospace; color: #EDE6DA; }
        .card { background: #1c1815; border: 1px solid rgba(181,170,156,0.3); border-radius: 28px; padding: 32px; display: flex; flex-direction: column; align-items: center; box-shadow: 0 20px 50px rgba(0,0,0,0.8); }
        .loader-box { position: relative; width: 380px; height: 380px; }
        svg { width: 100%; height: 100%; overflow: visible; }
        
        @keyframes stroke-loop {
          0% { stroke-dashoffset: 2200; }
          100% { stroke-dashoffset: 0; }
        }
        
        @keyframes pulse-glow {
          0%, 100% { filter: drop-shadow(0 0 6px #C8570F); }
          50% { filter: drop-shadow(0 0 16px #C8570F) drop-shadow(0 0 24px rgba(200,87,15,0.6)); }
        }

        .trace-line {
          stroke: #C8570F;
          stroke-width: 3.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          fill: none;
          stroke-dasharray: 400 1800;
          animation: stroke-loop 3s linear infinite, pulse-glow 2s ease-in-out infinite;
        }

        .guide-line {
          stroke: #38312b;
          stroke-width: 1.5;
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div style="font-size: 11px; letter-spacing: 0.25em; color: #C8570F; margin-bottom: 8px;">VINTAMOC // KINETIC SHAPE LOADER</div>
        <div style="font-size: 18px; font-weight: 900; margin-bottom: 20px;">SÍMBOLO VITROLA EM FORMAÇÃO</div>
        
        <div class="loader-box">
          <svg viewBox="0 0 500 500">
            <defs>
              <filter id="ballFilter" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="5" result="blur1" />
                <feGaussianBlur stdDeviation="2" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur1" />
                  <feMergeNode in="blur2" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <!-- Guide contours (faint background silhouette) -->
            <!-- Suitcase Base -->
            <path d="M 225 470 L 92 370 L 92 270 L 225 285 Z" class="guide-line" />
            <path d="M 225 470 L 438 375 L 438 198 L 225 285 Z" class="guide-line" />
            <path d="M 92 270 L 225 285 L 438 198 L 305 183 Z" class="guide-line" />
            <!-- Speaker Grille -->
            <path d="M 112 325 L 202 370 L 202 425 L 112 380 Z" class="guide-line" />
            <!-- Lid -->
            <path d="M 92 270 L 102 78 L 332 2 L 332 188 Z" class="guide-line" />
            <path d="M 102 78 L 65 125 L 92 270" class="guide-line" />
            <path d="M 65 125 L 295 48 L 332 2" class="guide-line" />
            <path d="M 125 105 L 285 52 L 285 170 L 125 220 Z" class="guide-line" stroke="#52463e" />
            <path d="M 135 115 L 265 72 L 265 160 L 135 200 Z" class="guide-line" stroke="#7a675a" fill="#141210" />

            <!-- Vinyl Record -->
            <ellipse cx="298" cy="286" rx="138" ry="70" transform="rotate(-13 298 286)" class="guide-line" stroke="#4a3e35" />
            <ellipse cx="298" cy="286" rx="40" ry="20" transform="rotate(-13 298 286)" class="guide-line" stroke="#C8570F" fill="#141210" />

            <!-- Tonearm -->
            <path d="M 148 285 L 180 262 L 180 274 L 156 292 Z" class="guide-line" fill="#EDE6DA" />
            <path d="M 178 268 L 306 280" class="guide-line" stroke="#EDE6DA" stroke-width="2" />
            <circle cx="306" cy="280" r="3" fill="#C8570F" />

            <!-- Master Path of the Vitrola that the ball traces and forms! -->
            <path id="masterVitrolaPath"
              d="
                M 225 470 
                L 92 370 
                L 92 270 
                L 65 125 
                L 295 48 
                L 332 2 
                L 332 188 
                L 438 198 
                L 438 375 
                L 225 470
                L 225 285
                L 92 270
                M 225 285
                L 438 198
                M 125 105 L 285 52 L 285 170 L 125 220 Z
                M 135 115 L 265 72 L 265 160 L 135 200 Z
                M 160 286
                A 138 70 0 1 1 436 286
                A 138 70 0 1 1 160 286
                M 178 268 L 306 280
              "
              class="trace-line"
            />

            <!-- Plaque Text: VINTAMOC -->
            <text x="160" y="150" fill="#EDE6DA" font-size="16" font-weight="900" font-style="italic" letter-spacing="2" transform="rotate(-18 160 150)">
              VINTAMOC
            </text>

            <!-- A BOLA QUE GIRA (Luminous Orb racing along the Vitrola contours!) -->
            <g filter="url(#ballFilter)">
              <!-- Leading Orb -->
              <circle r="7.5" fill="#ffffff">
                <animateMotion
                  dur="3s"
                  repeatCount="indefinite"
                >
                  <mpath href="#masterVitrolaPath" />
                </animateMotion>
              </circle>
              <!-- Outer Glow Ring -->
              <circle r="14" fill="none" stroke="#C8570F" stroke-width="3" opacity="0.8">
                <animateMotion
                  dur="3s"
                  repeatCount="indefinite"
                >
                  <mpath href="#masterVitrolaPath" />
                </animateMotion>
              </circle>
              <!-- Comet Tail Particle 1 -->
              <circle r="5" fill="#C8570F" opacity="0.6">
                <animateMotion
                  dur="3s"
                  begin="-0.06s"
                  repeatCount="indefinite"
                >
                  <mpath href="#masterVitrolaPath" />
                </animateMotion>
              </circle>
              <!-- Comet Tail Particle 2 -->
              <circle r="3.5" fill="#C8570F" opacity="0.35">
                <animateMotion
                  dur="3s"
                  begin="-0.12s"
                  repeatCount="indefinite"
                >
                  <mpath href="#masterVitrolaPath" />
                </animateMotion>
              </circle>
            </g>

            <!-- Secondary Orbiting Vinyl Particle on Platter -->
            <circle r="4.5" fill="#EDE6DA" filter="url(#ballFilter)">
              <animateMotion
                dur="1.5s"
                repeatCount="indefinite"
                path="M 160 286 A 138 70 0 1 1 436 286 A 138 70 0 1 1 160 286"
              />
            </circle>

          </svg>
        </div>

        <div style="margin-top: 16px; font-size: 11px; color: #B5AA9C; letter-spacing: 0.1em;">
          A BOLA TRAÇA OS CONTORNOS DA VITROLA VINTAMOC
        </div>
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join('C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55', 'test_vitrola_shape_tracer.png') });
  console.log('Saved test_vitrola_shape_tracer.png');
  await browser.close();
}

testFullShapeLoader().catch(console.error);
