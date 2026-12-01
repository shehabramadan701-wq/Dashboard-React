/**
 * بيحوّل reel.html لفيديو MP4 (فريم فريم) + صورة غلاف.
 *
 * المتطلبات: Playwright (npx playwright install chromium) و ffmpeg.
 * التشغيل من فولدر landing:
 *   node scripts/reel/render.cjs
 * الناتج:
 *   public/video/mercado-reel.mp4
 *   public/video/mercado-reel-poster.jpg
 */
const { chromium } = require('playwright');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const FPS = 30;
const htmlFile = path.join(__dirname, 'reel.html');
const outDir = path.join(__dirname, '..', '..', 'public', 'video');
const framesDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mercado-reel-'));

(async () => {
  const browser = await chromium.launch();
  // التصميم 1280×720 بس بنصوّره ×1.5 = فيديو 1920×1080
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
  await page.goto('file://' + htmlFile, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    await document.fonts.load('900 100px Alexandria');
    await document.fonts.ready;
  });

  const duration = await page.evaluate(() => window.reelDuration);
  const total = Math.round(duration * FPS);
  console.log(`Rendering ${total} frames (${duration}s)…`);

  for (let i = 0; i < total; i++) {
    await page.evaluate((t) => window.seek(t), i / FPS);
    const file = path.join(framesDir, `f${String(i).padStart(4, '0')}.jpg`);
    await page.screenshot({ path: file, type: 'jpeg', quality: 92 });
    if (i % 60 === 0) console.log(`  ${i}/${total}`);
  }
  await browser.close();

  fs.mkdirSync(outDir, { recursive: true });
  execFileSync('ffmpeg', [
    '-y', '-v', 'error',
    '-framerate', String(FPS),
    '-i', path.join(framesDir, 'f%04d.jpg'),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '20',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    path.join(outDir, 'mercado-reel.mp4'),
  ]);
  // الغلاف = فريم اللوجو كامل (الثانية 4)
  fs.copyFileSync(path.join(framesDir, `f${String(4 * FPS).padStart(4, '0')}.jpg`), path.join(outDir, 'mercado-reel-poster.jpg'));
  fs.rmSync(framesDir, { recursive: true, force: true });
  console.log('Done → public/video/mercado-reel.mp4');
})();
