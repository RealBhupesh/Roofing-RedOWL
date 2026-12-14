import { beforeEach, describe, expect, it, vi } from "vitest";
import { parseSiteConfig } from "@/config/schema";
import { getEstimateAdapter } from "@/lib/estimate-adapter";

const load = () => import("@/config/site");
beforeEach(() => void vi.resetModules());

describe("site configuration", () => {
  it.each([undefined, ""])("defaults to demo when the mode is %j", async (mode) => {
    vi.stubEnv("NEXT_PUBLIC_SITE_MODE", mode);
    expect((await load()).siteConfig.mode).toBe("demo");
  });

  it("claims no contact details, credentials, coverage or profiles in demo", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_MODE", "demo");
    const { siteConfig } = await load();
    expect(siteConfig).toMatchObject({ contact: {}, verifiedCredentials: [], socialLinks: [], serviceAreas: [] });
  });

  it("refuses to load in production with the demo's details", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_MODE", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
    await expect(load()).rejects.toThrow(/build stopped/);
  });

  it("refuses an unknown mode", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_MODE", "live");
    await expect(load()).rejects.toThrow(/build stopped/);
  });
});

describe("production requirements", () => {
  const complete = {
    mode: "production", siteUrl: "https://example.com", businessName: "Example Roofing", wordmark: { name: "Example", descriptor: "Roofing" }, tagline: "Example",
    primaryCta: { label: "Request", href: "/estimate" }, trade: "roofing", locale: "en-US", serviceAreas: ["Example Town"],
    contact: { phone: "202-555-0142", email: "hello@example.com" }, verifiedCredentials: [], socialLinks: [],
    brand: { primary: "#17382F", accent: "#A74A2E", background: "#F7F5F0" }, agency: { name: "RedOwl Studio", url: "https://redowl.studio" },
    approvals: { content: true, imagery: true, privacyNotice: true, leadDeliveryTested: true },
  };

  it("accepts a complete configuration", () => {
    expect(parseSiteConfig(complete).mode).toBe("production");
  });

  it.each([
    ["no site URL", { siteUrl: undefined }],
    ["an insecure site URL", { siteUrl: "http://example.com" }],
    ["no service areas", { serviceAreas: [] }],
    ["no phone", { contact: { email: "hello@example.com" } }],
    ["no email", { contact: { phone: "202-555-0142" } }],
    ["no approvals", { approvals: undefined }],
    ["untested lead delivery", { approvals: { ...complete.approvals, leadDeliveryTested: false } }],
    ["unapproved imagery", { approvals: { ...complete.approvals, imagery: false } }],
  ])("rejects %s", (_, change) => {
    expect(() => parseSiteConfig({ ...complete, ...change })).toThrow(/build stopped/);
  });

  it("has no production form adapter to fall back on", () => {
    expect(() => getEstimateAdapter("production")).toThrow(/No production estimate adapter/);
  });
});
