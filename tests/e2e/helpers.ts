import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export const routes = [
  "/", "/services", "/services/roof-replacement", "/services/roof-repair", "/services/storm-damage",
  "/projects", "/projects/shingle-style-house", "/projects/copper-ranch", "/projects/craftsman-bungalow", "/projects/cedar-dormers", "/projects/adobe-cottage", "/projects/standing-seam-farmhouse",
  "/about", "/service-areas", "/estimate", "/contact", "/privacy",
];

export async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
}

export async function completeWithSample(page: Page) {
  await page.getByRole("button", { name: "Fill with sample details" }).click();
  await page.getByRole("button", { name: "Continue to contact details" }).click();
  await page.getByRole("checkbox", { name: /I understand this is a demonstration/ }).check();
  await page.getByRole("button", { name: "Submit demo request" }).click();
  await expect(page.getByRole("heading", { name: "Demo request complete. No information was sent to a contractor." })).toBeFocused();
}
