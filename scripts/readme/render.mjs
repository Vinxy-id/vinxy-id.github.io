/**
 * Renders the README images from the real site.
 *
 *   node scripts/readme/render.mjs
 *
 * Starts the site on port 4101, screenshots it at 2x with the installed Google
 * Chrome, frames the shots, and writes the PNGs to docs/readme/.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'docs/readme');
const PORT = 4101;
const SITE = `http://127.0.0.1:${PORT}/`;

const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };

// `offset` is the scroll distance in px from the top of the section.
const SHOTS = {
  heroDesktop: { theme: 'dark', viewport: { width: 1440, height: 900 }, section: 'hero', offset: 0 },
  heroPhone: { theme: 'dark', ...PHONE, section: 'hero', offset: 0 },
  projectsDesktop: { theme: 'dark', viewport: { width: 1440, height: 900 }, section: 'projects', offset: 460 },
  projectsPhone: { theme: 'dark', ...PHONE, section: 'projects', offset: 33 },
  filmsDesktop: { theme: 'light', viewport: { width: 1440, height: 788 }, section: 'films', offset: 235 },
  designPhone: { theme: 'light', ...PHONE, section: 'design', offset: -90 },
};

async function capture(browser, { theme, section, offset, ...device }) {
  const context = await browser.newContext({ ...device, colorScheme: theme, deviceScaleFactor: 2 });
  const page = await context.newPage();
  await page.goto(SITE);
  // The site removes its loader once the app, hero photo and fonts are in.
  await page.waitForFunction(() => !document.getElementById('loader'), null, { timeout: 30_000 });

  await page.evaluate(
    ([id, by]) => {
      const top = document.getElementById(id).getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: id === 'hero' ? 0 : top + by, behavior: 'instant' });
    },
    [section, offset],
  );

  // Every image on screen must have arrived; a missing one fails the run.
  const missingImages = () =>
    [...document.images]
      .filter((img) => {
        const box = img.getBoundingClientRect();
        const onScreen =
          box.width > 0 && box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth;
        return onScreen && !(img.complete && img.naturalWidth > 0);
      })
      .map((img) => img.currentSrc || img.src);
  const deadline = Date.now() + 10_000;
  let missing;
  while ((missing = await page.evaluate(missingImages)).length) {
    if (Date.now() > deadline) throw new Error(`#${section}: images did not load: ${missing.join(', ')}`);
    await page.waitForTimeout(200);
  }
  // Let the entrance animations, parallax springs and particles settle.
  await page.waitForTimeout(2500);

  const png = await page.screenshot();
  await context.close();
  return `data:image/png;base64,${png.toString('base64')}`;
}

const browserFrame = (src, theme, width) => `
  <figure class="browser ${theme}" style="width:${width}px">
    <div class="bar"><i></i><i></i><i></i><span>vinxy-id.github.io</span></div>
    <img src="${src}">
  </figure>`;

const phoneFrame = (src, width) => `
  <figure class="phone" style="width:${width}px"><img src="${src}"></figure>`;

// Same strokes as the wordmark in the site's loader (index.html).
const WORDMARK = `
  <svg class="wordmark" viewBox="0 0 560 110">
    <path d="M10 10 L42 98 L74 10 M103 5 V105 M136 105 V14 L196 96 V5 M222 6 L286 104 M286 6 L222 104 M306 6 L340 60 V105 M374 6 L340 60"/>
    <path class="id" d="M431 5 V105 M467 105 V13.5 H498 Q542 13.5 542 55 Q542 96.5 498 96.5 H467"/>
  </svg>`;

const CSS = `
  * { box-sizing: border-box; margin: 0; }
  body { width: 2000px; }
  .stage { position: relative; width: 2000px; overflow: hidden; border-radius: 36px;
    display: flex; align-items: center; justify-content: center; gap: 72px; }
  .ember { background: radial-gradient(circle at 30% 0%, #ff7a45, #ff5a1f 55%, #e64a12); }
  .ink { background: radial-gradient(circle at 78% 30%, #5c2410, #24130d 42%, #0c0c0c 78%); }
  .paper { background: radial-gradient(circle at 25% 20%, #f6f1e7, #e2dacb); }
  .browser { overflow: hidden; border-radius: 18px; border: 1px solid rgba(215,226,234,.18);
    background: #141416; box-shadow: 0 50px 90px -30px rgba(0,0,0,.6); }
  .browser img, .phone img { display: block; width: 100%; }
  .bar { height: 44px; padding: 0 20px; display: flex; align-items: center; gap: 9px; background: #18181b; }
  .bar i { width: 13px; height: 13px; border-radius: 50%; background: #e11d48; }
  .bar i:nth-child(2) { background: #d97706; }
  .bar i:nth-child(3) { background: #059669; }
  .bar span { margin-left: 14px; font: 500 16px "JetBrains Mono", Consolas, monospace; color: rgba(215,226,234,.75); }
  .browser.light { background: #fff; border-color: rgba(18,19,22,.14); box-shadow: 0 50px 90px -35px rgba(60,40,20,.55); }
  .light .bar { background: #fff; }
  .light .bar span { color: rgba(18,19,22,.7); }
  .phone { padding: 12px; border-radius: 58px; background: #08080a; flex: none;
    box-shadow: 0 0 0 2px #3a3a40, 0 50px 90px -25px rgba(0,0,0,.65); }
  .phone img { border-radius: 46px; }
  .wordmark { width: 440px; overflow: visible; fill: none; stroke: #0c0c0c; stroke-width: 17; }
  .wordmark .id { stroke: #fff4e6; }
  /* The banner phone runs off the bottom edge, below the hero buttons. */
  .banner .browser { position: absolute; left: 72px; top: 71px; }
  .banner .wordmark { position: absolute; right: 96px; top: 80px; }
  .banner .phone { position: absolute; right: 88px; top: 206px; }
`;

const compositions = (shot) => ({
  'banner.png': `<div class="stage ember banner" style="height:1000px">
      ${browserFrame(shot.heroDesktop, 'dark', 1300)}${WORDMARK}${phoneFrame(shot.heroPhone, 456)}</div>`,
  'projects.png': `<div class="stage ink" style="height:1040px">
      ${browserFrame(shot.projectsDesktop, 'dark', 1360)}${phoneFrame(shot.projectsPhone, 414)}</div>`,
  'films-design.png': `<div class="stage paper" style="height:1040px">
      ${phoneFrame(shot.designPhone, 414)}${browserFrame(shot.filmsDesktop, 'light', 1360)}</div>`,
});

const server = await createServer({
  root: ROOT,
  logLevel: 'error',
  server: { host: '127.0.0.1', port: PORT, strictPort: true, hmr: false },
});
let browser;
try {
  await server.listen();
  browser = await chromium.launch({ channel: 'chrome' });

  const shots = Object.fromEntries(
    await Promise.all(Object.entries(SHOTS).map(async ([name, shot]) => [name, await capture(browser, shot)])),
  );

  await fs.mkdir(OUT, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 2000, height: 1100 } });
  for (const [file, body] of Object.entries(compositions(shots))) {
    await page.setContent(
      `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500&display=swap">
       <style>${CSS}</style>${body}`,
    );
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((img) => img.decode()));
    });
    const target = path.join(OUT, file);
    // Transparent outside the rounded corners, for GitHub's light and dark themes.
    await page.locator('.stage').screenshot({ path: target, omitBackground: true });
    const { size } = await fs.stat(target);
    console.log(`${path.relative(ROOT, target)}  ${(size / 1024).toFixed(0)} KB`);
  }
} finally {
  await browser?.close();
  await server.close();
}
