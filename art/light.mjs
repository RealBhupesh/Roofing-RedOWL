/** Saves the first frame of the hero light as public/images/brand/light.{avif,webp}. Needs a running site: node art/light.mjs http://localhost:3000 */
import { chromium } from "@playwright/test";
import sharp from "sharp";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript(() => {
  const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, options) { return get.call(this, type, { ...options, preserveDrawingBuffer: true }); };
  // Hold the clock so only the first frame is ever drawn.
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (callback) => raf(() => callback(1000));
});
await page.goto(process.argv[2] ?? "http://localhost:3000");
await page.waitForSelector(".light-field canvas[data-ready]");
const png = await page.evaluate(() => document.querySelector(".light-field canvas").toDataURL("image/png"));
await browser.close();
const still = sharp(Buffer.from(png.split(",")[1], "base64")).resize(1200);
await still.clone().avif({ quality: 50, effort: 9 }).toFile("public/images/brand/light.avif");
await still.clone().webp({ quality: 50, alphaQuality: 60, effort: 6 }).toFile("public/images/brand/light.webp");
