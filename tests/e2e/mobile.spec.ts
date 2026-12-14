import { expect, test } from "@playwright/test";
import { expectAccessible } from "./helpers";

test.describe("mobile navigation", () => {
  test("opens, contains focus, closes with Escape and returns focus", async ({ page }) => {
    await page.goto("/");
    const open = page.getByRole("button", { name: "Open menu" });
    await open.press("Enter");
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expectAccessible(page);
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press("Tab");
      // Focus may pass through the browser's own controls, but never reaches the page behind.
      expect(await page.evaluate(() => document.activeElement === document.body || Boolean(document.activeElement?.closest("dialog")))).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(open).toBeFocused();
  });

  test("navigates, closes and leaves the page scrollable", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).tap();
    await page.getByRole("dialog").getByRole("link", { name: "Our Work" }).tap();
    await expect(page).toHaveURL("/projects");
    await expect(page.getByRole("dialog")).toBeHidden();
    await page.evaluate(() => scrollTo(0, 600));
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(300);
  });
});

test("the sticky estimate button appears after the hero and never on the form", async ({ page }) => {
  await page.goto("/");
  const bar = page.locator("[data-mobile-cta]");
  await expect(bar).not.toBeInViewport();
  await page.evaluate(() => scrollTo(0, 1200));
  await expect(bar).toBeInViewport();
  await page.goto("/estimate");
  await expect(bar).toHaveCount(0);
});

test("with reduced motion nothing depends on scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  // The sticky bar still waits for the hero to pass, but appears in one step instead of sliding.
  // (The header's backdrop, a pseudo-element, only fades.)
  const easings = await page.evaluate(() => document.getAnimations().filter((a) => !(a.effect as KeyframeEffect).pseudoElement).map((a) => getComputedStyle((a.effect as KeyframeEffect).target!).animationTimingFunction));
  expect(easings.filter((easing) => easing !== "steps(1)")).toEqual([]);
  await page.evaluate(() => scrollTo(0, 1200));
  await expect(page.locator("[data-mobile-cta]")).toBeInViewport();
});
