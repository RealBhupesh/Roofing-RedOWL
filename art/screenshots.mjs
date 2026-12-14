/** Saves review screenshots to docs/screenshots. Needs a running site: node art/screenshots.mjs http://localhost:3000 */
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const pages = { home: "/", services: "/services", "service-detail": "/services/roof-replacement", projects: "/projects", "project-detail": "/projects/copper-ranch", about: "/about", "service-areas": "/service-areas", estimate: "/estimate" };
await mkdir("docs/screenshots", { recursive: true });
const browser = await chromium.launch();
for (const [label, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  for (const [name, path] of Object.entries(pages)) {
    await page.goto(base + path);
    await page.waitForTimeout(1300); // the hero's entrance
    await page.screenshot({ path: `docs/screenshots/${name}-${label}.jpg`, type: "jpeg", quality: 82 });
  }
  await page.goto(base);
  const anatomy = await page.evaluate(() => document.querySelector(".anatomy-stage").getBoundingClientRect().top + scrollY - 80);
  await page.evaluate((y) => scrollTo(0, y + (innerWidth > 960 ? 700 : 0)), anatomy);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `docs/screenshots/roof-anatomy-${label}.jpg`, type: "jpeg", quality: 82 });
}
await browser.close();
