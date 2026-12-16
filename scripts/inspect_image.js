const puppeteer = require('puppeteer-core');
const path = require('path');

async function test() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  const fileUrl = 'file:///' + path.resolve('public/images/vitrola-vintamoc.jpg').replace(/\\/g, '/');
  
  await page.goto(fileUrl);
  const colors = await page.evaluate(() => {
    const img = document.querySelector('img');
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    const corner = ctx.getImageData(10, 10, 1, 1).data;
    const centerRecord = ctx.getImageData(300, 270, 1, 1).data;
    const whiteBox = ctx.getImageData(400, 400, 1, 1).data;
    return {
      width: img.naturalWidth,
      height: img.naturalHeight,
      cornerRgb: [corner[0], corner[1], corner[2]],
      centerRecordRgb: [centerRecord[0], centerRecord[1], centerRecord[2]],
      whiteBoxRgb: [whiteBox[0], whiteBox[1], whiteBox[2]]
    };
  });

  console.log('Image details:', colors);
  await browser.close();
}

test().catch(console.error);
