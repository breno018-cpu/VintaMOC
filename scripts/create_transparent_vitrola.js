const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

async function processImage() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  const fileUrl = 'file:///' + path.resolve('public/images/vitrola-vintamoc.jpg').replace(/\\/g, '/');
  
  await page.goto(fileUrl);
  const dataUrl = await page.evaluate(() => {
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

    // BFS Flood Fill from edges (0,0), (w-1, 0), (0, h-1), (w-1, h-1)
    // Target color is around rgb(215, 215, 215) with tolerance
    const visited = new Uint8Array(w * h);
    const queue = [];

    function isBg(r, g, b) {
      // background is uniform light gray around 210-225
      return r >= 200 && r <= 230 && g >= 200 && g <= 230 && b >= 200 && b <= 230 && Math.abs(r - g) < 15 && Math.abs(g - b) < 15;
    }

    // Push all 4 border pixels
    for (let x = 0; x < w; x++) {
      queue.push([x, 0]);
      queue.push([x, h - 1]);
    }
    for (let y = 0; y < h; y++) {
      queue.push([0, y]);
      queue.push([w - 1, y]);
    }

    while (queue.length > 0) {
      const [x, y] = queue.pop();
      const idx = y * w + x;
      if (visited[idx]) continue;
      visited[idx] = 1;

      const pIdx = idx * 4;
      const r = data[pIdx];
      const g = data[pIdx + 1];
      const b = data[pIdx + 2];

      if (isBg(r, g, b)) {
        // Set transparent
        data[pIdx + 3] = 0;

        // check 4 neighbors
        if (x > 0 && !visited[idx - 1]) queue.push([x - 1, y]);
        if (x < w - 1 && !visited[idx + 1]) queue.push([x + 1, y]);
        if (y > 0 && !visited[idx - w]) queue.push([x, y - 1]);
        if (y < h - 1 && !visited[idx + w]) queue.push([x, y + 1]);
      }
    }

    ctx.putImageData(imgData, 0, 0);
    return canvas.toDataURL('image/png');
  });

  const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');
  fs.writeFileSync('public/images/vitrola-vintamoc.png', base64Data, 'base64');
  console.log('Saved transparent PNG: public/images/vitrola-vintamoc.png');
  await browser.close();
}

processImage().catch(console.error);
