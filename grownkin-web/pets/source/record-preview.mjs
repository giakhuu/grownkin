import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const baseURL = process.env.PET_PREVIEW_URL ?? 'http://127.0.0.1:3000';
const output = fileURLToPath(new URL('../../../.lavish/pet-assets/clover-v2-motion.webm', import.meta.url));
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 640, height: 640 } });
  await page.goto(`${baseURL}/pet/preview?showcase=green&stage=3`);
  await page.locator('canvas[data-ready=true]').waitFor({ state: 'visible' });
  const base64 = await page.evaluate(async () => {
    const canvas = document.querySelector('canvas');
    const composite = document.createElement('canvas'); composite.width = canvas.width; composite.height = canvas.height;
    const context = composite.getContext('2d');
    let frame;
    const draw = () => { context.fillStyle = '#f8faf6'; context.fillRect(0, 0, composite.width, composite.height); context.drawImage(canvas, 0, 0); frame = requestAnimationFrame(draw); };
    draw();
    const stream = composite.captureStream(24);
    const recorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9', videoBitsPerSecond: 2_000_000 });
    const chunks = [];
    recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    const stopped = new Promise(resolve => { recorder.onstop = resolve; });
    recorder.start();
    await new Promise(resolve => setTimeout(resolve, 2400));
    document.querySelector('.pet-touch').click();
    await new Promise(resolve => setTimeout(resolve, 1900));
    recorder.stop(); await stopped;
    for (const track of stream.getTracks()) track.stop();
    cancelAnimationFrame(frame);
    return await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.readAsDataURL(new Blob(chunks, { type: 'video/webm' }));
    });
  });
  await writeFile(output, Buffer.from(base64, 'base64'));
  console.log(`Recorded ${output}`);
} finally { await browser.close(); }
