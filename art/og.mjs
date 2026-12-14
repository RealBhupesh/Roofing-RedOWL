/** Renders public/og.png (1200×630) from the hero cut-out and the wordmark. Run: node art/og.mjs */
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const b64 = (buffer, type) => `data:${type};base64,${buffer.toString("base64")}`;
const font = b64(await readFile("app/fonts/MonaSans-latin.woff2"), "font/woff2");
const light = b64(await readFile("public/images/brand/light.avif"), "image/avif");
const gable = b64(await sharp("public/images/hero/gable.webp").resize(2400).png().toBuffer(), "image/png");

const html = `<!doctype html><style>
@font-face{font-family:Mona;src:url(${font});font-weight:200 900;font-stretch:75% 125%}
*{margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:#fcfbf9;color:#17382f;font-family:Mona}
img{position:absolute;width:1440px;left:40px;top:-60px;clip-path:inset(0 0 0 300px)}
.light{width:1350px;left:60px;top:-30px;clip-path:none}
.mark{position:absolute;left:64px;top:56px;display:flex;gap:14px;align-items:center;font-size:27px;font-weight:600;letter-spacing:-.03em;font-stretch:104%}
.mark span{font-weight:400;opacity:.75}
h1{position:absolute;left:62px;top:150px;font-size:69px;line-height:1.02;font-weight:360;font-stretch:103%;letter-spacing:-.045em}
p{position:absolute;left:64px;bottom:56px;font-size:21px;font-weight:500;line-height:1.35}
</style><img class="light" src="${light}"><img src="${gable}"><div class="mark"><svg width="48" viewBox="0 0 40 34" fill="none" stroke="currentColor"><path d="M1.5 16.5 20 4l18.5 12.5" stroke-width="4.2"/><circle cx="12.6" cy="23.5" r="6" stroke-width="3.6"/><circle cx="27.4" cy="23.5" r="6" stroke-width="3.6"/><path d="m17.3 28.5 2.7 5 2.7-5z" fill="currentColor"/></svg><div>RedOwl <span>Roofing</span></div></div>
<h1>A stronger roof.<br>A more confident<br>home.</h1><p>Website concept by RedOwl Studio<br>Fictional business</p>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
const shot = await page.screenshot();
await browser.close();
await writeFile("public/og.png", await sharp(shot).png({ palette: true, quality: 90 }).toBuffer());
