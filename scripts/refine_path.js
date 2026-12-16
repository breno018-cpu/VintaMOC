const puppeteer = require('puppeteer-core');
const path = require('path');

async function refinePath() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 700, height: 700 });

  const imgPath = 'file:///' + path.resolve('public/images/vitrola-vintamoc.png').replace(/\\/g, '/');

  // Let's create an animated test where a glowing ball travels around the exact contours of the vitrola!
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { margin: 0; background: #141210; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: monospace; color: #EDE6DA; }
        .wrapper { position: relative; width: 440px; height: 440px; }
        .bg-img { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.15; }
        svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
        
        /* Neon glowing lines */
        .contour-base { stroke: #2a241f; stroke-width: 2.5; fill: none; }
        .contour-draw {
          stroke: #C8570F;
          stroke-width: 3.5;
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
          filter: drop-shadow(0 0 8px #C8570F);
        }
      </style>
    </head>
    <body>
      <h2 style="margin: 0 0 10px 0; color: #C8570F;">VITROLA SHAPE LOADER PROTOTYPE</h2>
      <div class="wrapper">
        <img class="bg-img" src="${imgPath}" />
        <svg viewBox="0 0 500 500">
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <radialGradient id="ballGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="35%" stop-color="#C8570F" />
              <stop offset="100%" stop-color="transparent" />
            </radialGradient>
          </defs>

          <!-- Continuous Suitcase Silhouette Trajectory -->
          <path id="vitrolaContour"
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
              Z
            "
            class="contour-base"
          />

          <!-- Internal Deck & Lines -->
          <path d="M 92 270 L 225 285 L 438 198" class="contour-base" />
          <path d="M 225 285 L 225 470" class="contour-base" />

          <!-- Lid Inner Panel & Plaque -->
          <path d="M 125 105 L 285 52 L 285 170 L 125 220 Z" class="contour-base" />
          <path d="M 135 115 L 265 72 L 265 160 L 135 200 Z" class="contour-base" stroke="#C8570F" />

          <!-- Vinyl Ellipse -->
          <ellipse id="vinylPath" cx="298" cy="286" rx="136" ry="72" transform="rotate(-13 298 286)" class="contour-base" />
          <ellipse cx="298" cy="286" rx="42" ry="22" transform="rotate(-13 298 286)" stroke="#EDE6DA" stroke-width="2" fill="none" opacity="0.6" />

          <!-- Tonearm -->
          <path d="M 148 285 L 182 262 L 180 274 L 156 292 Z" stroke="#EDE6DA" stroke-width="2" fill="#141210" />
          <path d="M 178 268 L 306 280" stroke="#EDE6DA" stroke-width="3" />
          <circle cx="306" cy="280" r="3" fill="#C8570F" />

          <!-- Animated Path Trace: Vitrola Outer & Inner Shell -->
          <path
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
            "
            class="contour-draw"
            stroke-dasharray="1400"
            stroke-dashoffset="350"
          />

          <!-- The "Bola que Gira" (Orbiting glowing particle) following the vitrola contour! -->
          <circle r="7" fill="#ffffff" filter="url(#glow)">
            <animateMotion
              path="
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
                L 225 285
                L 438 198
              "
              dur="3.2s"
              repeatCount="indefinite"
            />
          </circle>

          <!-- The second "Bola que Gira" rotating on the Vinyl Ellipse! -->
          <circle r="6" fill="#C8570F" filter="url(#glow)">
            <animateMotion
              path="
                M 298 214
                A 136 72 0 1 1 297.9 214
              "
              dur="1.8s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
      </div>
    </body>
    </html>
  `;

  await page.setContent(html);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join('C:\\Users\\laure\\.gemini\\antigravity\\brain\\ec0011ed-13c7-41fc-83c9-47c4da653b55', 'test_vitrola_ball_motion.png') });
  console.log('Saved test_vitrola_ball_motion.png');
  await browser.close();
}

refinePath().catch(console.error);
