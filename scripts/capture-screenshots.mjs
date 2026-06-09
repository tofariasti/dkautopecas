import { chromium } from 'playwright-core';
import { mkdir } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '../assets/screenshots');
const BASE = 'https://dkautopecas.netlify.app';
const VIEWPORT = { width: 1440, height: 900 };

const shots = [
  { file: '01-hero.png', url: `${BASE}/`, wait: 2500 },
  { file: '02-produtos.png', url: `${BASE}/#produtos`, wait: 1500 },
  { file: '06-diferenciais.png', url: `${BASE}/#diferenciais`, wait: 1500 },
  { file: '03-canais.png', url: `${BASE}/#canais`, wait: 1500 },
  { file: '04-localizacao.png', url: `${BASE}/#localizacao`, wait: 1500 },
  { file: '05-cta.png', url: `${BASE}/#contato`, wait: 1500 },
];

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
});

try {
  await mkdir(OUT_DIR, { recursive: true });
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  });
  const page = await context.newPage();

  for (const shot of shots) {
    await page.goto(shot.url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(shot.wait);
    // Hide preloader if still visible
    await page.evaluate(() => {
      const preloader = document.querySelector('.preloader');
      if (preloader) preloader.style.display = 'none';
    });
    const outPath = path.join(OUT_DIR, shot.file);
    await page.screenshot({ path: outPath, type: 'png' });
    console.log(`Saved ${shot.file} (${VIEWPORT.width}x${VIEWPORT.height})`);
  }
} finally {
  await browser.close();
}
