/*
 * Derives the logo variants the site needs from the single supplied artwork:
 *
 *   logo.png            the original, as supplied (1319 x 704)
 *   logo-mark.png       just the "M" monogram — used in the header and footer
 *                       where a full wordmark would be far too wide
 *   logo-full.png       the whole lockup, trimmed of its transparent padding
 *
 * Uses the browser's canvas via Puppeteer rather than adding an image
 * dependency to the project. Run after replacing logo.png:
 *
 *   node scripts/make-logo-variants.mjs
 */
import { writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = resolve(ROOT, 'public/images/brand/logo.png');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

if (!existsSync(SRC)) {
  console.error('Missing public/images/brand/logo.png');
  process.exit(1);
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--allow-file-access-from-files'],
});
const page = await browser.newPage();
await page.goto(pathToFileURL(SRC).href, { waitUntil: 'load' });

const out = await page.evaluate(async (href) => {
  const img = new Image();
  img.src = href;
  await img.decode();

  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, c.width, c.height).data;

  const alphaAt = (x, y) => d[(y * c.width + x) * 4 + 3];

  // Trim transparent padding.
  let minX = c.width, minY = c.height, maxX = 0, maxY = 0;
  for (let y = 0; y < c.height; y++) {
    for (let x = 0; x < c.width; x++) {
      if (alphaAt(x, y) > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // Find the horizontal gap between the "M" mark and the wordmark below it by
  // scanning for the first fully-empty row after the mark.
  let splitY = 0;
  let seenInk = false;
  for (let y = minY; y <= maxY; y++) {
    let ink = false;
    for (let x = minX; x <= maxX; x++) {
      if (alphaAt(x, y) > 24) { ink = true; break; }
    }
    if (ink) seenInk = true;
    else if (seenInk && y > minY + 40) { splitY = y; break; }
  }
  if (!splitY) splitY = Math.round(minY + (maxY - minY) * 0.62);

  const crop = (sx, sy, sw, sh) => {
    const o = document.createElement('canvas');
    o.width = sw;
    o.height = sh;
    o.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    return o.toDataURL('image/png');
  };

  // The monogram sits centred with empty space either side, so trim the mark
  // band horizontally as well or the header logo carries dead padding.
  let mLeft = c.width, mRight = 0;
  for (let y = minY; y < splitY; y++) {
    for (let x = 0; x < c.width; x++) {
      if (alphaAt(x, y) > 24) {
        if (x < mLeft) mLeft = x;
        if (x > mRight) mRight = x;
      }
    }
  }

  return {
    full: crop(minX, minY, maxX - minX + 1, maxY - minY + 1),
    mark: crop(mLeft, minY, mRight - mLeft + 1, splitY - minY),
    dims: {
      full: [maxX - minX + 1, maxY - minY + 1],
      mark: [mRight - mLeft + 1, splitY - minY],
    },
  };
}, pathToFileURL(SRC).href);

await browser.close();

const save = (name, dataUrl) => {
  const b64 = dataUrl.split(',')[1];
  const path = resolve(ROOT, 'public/images/brand', name);
  writeFileSync(path, Buffer.from(b64, 'base64'));
  return path;
};

save('logo-full.png', out.full);
save('logo-mark.png', out.mark);

console.log('logo-full.png', out.dims.full.join(' x '));
console.log('logo-mark.png', out.dims.mark.join(' x '));
