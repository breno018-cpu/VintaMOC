const puppeteer = require('puppeteer-core');
const path = require('path');

async function findVinylCoords() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  const fileUrl = 'file:///' + path.resolve('public/images/vitrola-vintamoc.png').replace(/\\/g, '/');
  
  await page.goto(fileUrl);
  const coords = await page.evaluate(() => {
    const img = document.querySelector('img');
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    const w = canvas.width;
    const h = canvas.height;

    // Find black vinyl pixels (very dark pixels in the right-middle region: x > 150, y > 150)
    let minX = w, maxX = 0, minY = h, maxY = 0;
    let count = 0;
    let sumX = 0, sumY = 0;

    for (let y = 180; y < 400; y++) {
      for (let x = 160; x < 450; x++) {
        const idx = (y * w + x) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2], a = data[idx + 3];
        if (a > 200 && r < 30 && g < 30 && b < 30) {
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
          sumX += x;
          sumY += y;
          count++;
        }
      }
    }

    return {
      minX, maxX, minY, maxY,
      width: maxX - minX,
      height: maxY - minY,
      centerX: Math.round(sumX / count),
      centerY: Math.round(sumY / count),
      count
    };
  });

  console.log('Vinyl ellipse coordinates:', coords);
  await browser.close();
}

findVinylCoords().catch(console.error);
