import { expect, test } from "@playwright/test";
import { completeWithSample, expectAccessible } from "./helpers";

test("home to a completed demo request sends and stores nothing", async ({ page, context, baseURL }) => {
  const requests: { method: string; url: string; body: string | null }[] = [];
  page.on("request", (r) => requests.push({ method: r.method(), url: r.url(), body: r.postData() }));
  const logs: string[] = [];
  // Headless Chrome reports its own software-graphics warnings here; those are not ours.
  page.on("console", (m) => { if (!m.text().startsWith("[.WebGL")) logs.push(m.text()); });

  await page.goto("/");
  await page.locator("main").getByRole("link", { name: "Request a Free Estimate" }).first().click();
  await expect(page).toHaveURL("/estimate");
  await expect(page.getByText("This is a demo. Use sample details only. Nothing you enter will be sent or stored.")).toBeVisible();
  await completeWithSample(page);

  expect(requests.filter((r) => r.method !== "GET" || r.body)).toEqual([]);
  expect(requests.filter((r) => !r.url.startsWith(baseURL!) && !r.url.startsWith("data:"))).toEqual([]);
  expect(requests.filter((r) => /jordan|555-?0142|12345/i.test(decodeURIComponent(r.url)))).toEqual([]);
  expect(logs).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  const stored = await page.evaluate(async () => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, await indexedDB.databases(), await caches.keys()]));
  expect(stored).not.toMatch(/jordan|0142|12345|Sample request/i);
  expect(JSON.parse(stored)[0]).toEqual({});
  await expect(page.locator("main")).not.toContainText(/jordan/i);
});

test("a service page preselects that service", async ({ page }) => {
  await page.goto("/services/storm-damage");
  await page.locator("main").getByRole("link", { name: /estimate|inspection/i }).first().click();
  await expect(page).toHaveURL(/service=storm-damage/);
  await expect(page.getByRole("radio", { name: /Storm damage/ })).toBeChecked();
});

test("an unknown service in the URL is ignored", async ({ page }) => {
  await page.goto("/estimate?service=gutters");
  await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
});

test("empty fields show associated errors, move focus and clear as they are fixed", async ({ page }) => {
  await page.goto("/estimate");
  await page.getByRole("button", { name: "Continue to contact details" }).click();
  await expect(page.getByRole("radio", { name: "Roof replacement" })).toBeFocused();
  await expect(page.getByRole("group", { name: "Service needed" })).toHaveAccessibleDescription("Choose the service you need");
  const zip = page.getByRole("textbox", { name: "ZIP code" });
  await expect(zip).toHaveAttribute("aria-invalid", "true");
  await expect(zip).toHaveAccessibleDescription(/five-digit ZIP/);
  await expectAccessible(page);

  await zip.fill("12345");
  // Straight to the next field: the cleared message must not move it out from under the pointer.
  await page.getByRole("radio", { name: "Single-family home" }).click();
  await expect(page.getByRole("radio", { name: "Single-family home" })).toBeChecked();
  await expect(page.getByText("Enter a five-digit ZIP code, like 12345")).toBeHidden();
});

test("step two needs a phone number only when phone is preferred", async ({ page }) => {
  await page.goto("/estimate");
  await page.getByRole("button", { name: "Fill with sample details" }).click();
  await page.getByRole("button", { name: "Continue to contact details" }).click();
  await expect(page.getByRole("heading", { name: "How should we reach you?" })).toBeFocused();
  await page.getByRole("textbox", { name: "Phone" }).fill("");
  await page.getByRole("radio", { name: "Phone" }).check();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Submit demo request" }).click();
  await expect(page.getByRole("textbox", { name: "Phone" })).toBeFocused();
  await expect(page.getByText("Add a phone number, or choose email instead")).toBeVisible();
  await page.getByRole("radio", { name: "Email" }).check();
  await expect(page.getByText("Add a phone number, or choose email instead")).toBeHidden();
});

test("going back keeps the first step's answers", async ({ page }) => {
  await page.goto("/estimate?service=roof-repair");
  await page.getByRole("button", { name: "Fill with sample details" }).click();
  await page.getByRole("button", { name: "Continue to contact details" }).click();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByRole("radio", { name: "Roof repair" })).toBeChecked();
  await expect(page.getByRole("radio", { name: "Single-family home" })).toBeChecked();
  await expect(page.getByRole("textbox", { name: "ZIP code" })).toHaveValue("12345");
  await expect(page.getByRole("combobox", { name: "Timeframe" })).toHaveValue("quarter");
});

test("starting again clears everything and still works; a reload does too", async ({ page }) => {
  await page.goto("/estimate");
  await completeWithSample(page);
  await page.getByRole("button", { name: "Start another request" }).click();
  await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: "ZIP code" })).toHaveValue("");
  await completeWithSample(page);
  await page.reload();
  await expect(page.getByRole("textbox", { name: "ZIP code" })).toHaveValue("");
});

test("both steps and the confirmation pass automated accessibility checks", async ({ page }) => {
  await page.goto("/estimate");
  await expectAccessible(page);
  await page.getByRole("button", { name: "Fill with sample details" }).click();
  await page.getByRole("button", { name: "Continue to contact details" }).click();
  await expectAccessible(page);
  await page.getByRole("button", { name: "Submit demo request" }).click();
  await expect(page.getByRole("checkbox")).toBeFocused();
  await expectAccessible(page);
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Submit demo request" }).click();
  await expect(page.getByRole("heading", { name: /Demo request complete/ })).toBeVisible();
  await expectAccessible(page);
});
