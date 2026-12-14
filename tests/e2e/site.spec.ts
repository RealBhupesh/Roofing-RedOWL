import { expect, test } from "@playwright/test";
import { expectAccessible, routes } from "./helpers";

for (const route of routes) {
  test(`${route} renders, discloses the demo and stays out of search`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex, ?nofollow/);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('a[href^="tel:"], a[href^="mailto:"], a[href="#"], a[href=""]')).toHaveCount(0);
    await expect(page.getByText("Website concept by RedOwl Studio · Fictional business · No real estimate requests")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

    // Step down the page so lazy images load, then confirm none are broken.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
    });
    await page.waitForLoadState("networkidle");
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.checkVisibility() && (!i.complete || !i.naturalWidth)).map((i) => i.currentSrc || i.src));
    expect(broken).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  test(`${route} passes automated accessibility checks`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    await expectAccessible(page);
  });
}

test("every internal link resolves", async ({ page, request }) => {
  const links = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((all) => all.map((a) => a.getAttribute("href")!))) links.add(href);
  }
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});

test("gallery filters show one category and keep the illustrative labels", async ({ page }) => {
  await page.goto("/projects");
  const cards = page.locator("main li").filter({ has: page.locator('a[href^="/projects/"]') });
  const total = await cards.count();
  const group = page.getByRole("group", { name: "Filter projects by service" });
  const filter = group.getByRole("button").nth(1);
  await filter.press("Enter");
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  await expect(group.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
  const shown = await cards.count();
  expect(shown).toBeGreaterThan(0);
  expect(shown).toBeLessThan(total);
  await expect(cards.getByText(/Illustrative/)).toHaveCount(shown);
  await expect(page.getByRole("status").filter({ hasText: "shown" })).toHaveText(new RegExp(`^${shown} `));
});

test("questions open from the keyboard", async ({ page }) => {
  await page.goto("/");
  const first = page.locator(".faq details").first();
  await first.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(first).toHaveAttribute("open", "");
  await expect(first.locator("p")).toBeVisible();
});

for (const path of ["/nope", "/services/gutters", "/projects/nope"]) {
  test(`${path} is a helpful 404`, async ({ page }) => {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByText(/^Website concept by RedOwl Studio/)).toBeVisible();
    await page.getByRole("link", { name: "Return home" }).click();
    await expect(page).toHaveURL("/");
  });
}

test("search engines are told to stay away and nothing is listed", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toMatch(/Disallow: \/\s*$/m);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("<url>");
  expect((await request.get("/og.png")).headers()["content-type"]).toBe("image/png");
});

test("no page scrolls sideways at any supported width", async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    for (const route of ["/", "/services/roof-replacement", "/projects", "/projects/copper-ranch", "/estimate", "/service-areas", "/privacy"]) {
      await page.goto(route);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${route} at ${width}`).toBeLessThanOrEqual(0);
    }
  }
});

test("the pitch slider works from the keyboard and updates the roof area", async ({ page }) => {
  await page.goto("/");
  const slider = page.getByRole("slider", { name: "Roof pitch" });
  await expect(slider).toHaveAttribute("aria-valuetext", /1,342 square feet/);
  await slider.press("End");
  await expect(page.getByText("12 in 12")).toBeVisible();
  await expect(page.getByText("1,697 sq ft")).toBeVisible();
});

test("the material picker swaps the picture and the facts", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("radio", { name: "Architectural asphalt" }).press("ArrowUp");
  await expect(page.getByRole("radio", { name: "Natural slate" })).toBeChecked();
  await expect(page.getByRole("img", { name: /natural slate tiles/ })).toBeVisible();
  await expect(page.getByText("Strong structures")).toBeVisible();
});
