import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import { writeFile } from 'node:fs/promises';

const output = fileURLToPath(new URL('../../public/pets/', import.meta.url));
const baseURL = process.env.PET_PREVIEW_URL ?? 'http://127.0.0.1:3000';
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 640, height: 640 }, deviceScaleFactor: 1 });
  page.on('pageerror', error => console.error(error.message));
  for (const [theme, species] of [['green', 'sprout'], ['lavender', 'bunny'], ['peach', 'fox'], ['mono', 'panda']]) {
    for (let stage = 1; stage <= 4; stage++) {
      await page.goto(`${baseURL}/pet/preview?capture=${theme}&stage=${stage}`);
      const canvas = page.locator('canvas[data-ready=true]');
      await canvas.waitFor({ state: 'visible', timeout: 45_000 });
      const png = await canvas.evaluate(element => element.toDataURL('image/png'));
      await writeFile(`${output}/${species}-${stage}.png`, Buffer.from(png.split(',')[1], 'base64'));
      console.log(`Rendered ${species}-${stage}.png`);
    }
  }
} finally { await browser.close(); }
