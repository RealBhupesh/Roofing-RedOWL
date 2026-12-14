import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { parseSiteConfig } from "@/config/schema";
import { ContactDetails } from "@/components/layout/contact-details";
import { FaqList } from "@/components/shared/faq-list";
import { ProjectGallery } from "@/components/shared/project-gallery";
import { faqs } from "@/content/faqs";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

describe("dynamic routes", () => {
  it("generates exactly the three known services and refuses others", async () => {
    const page = await import("@/app/services/[slug]/page");
    expect(page.generateStaticParams()).toEqual(["roof-replacement", "roof-repair", "storm-damage"].map((slug) => ({ slug })));
    expect(page.dynamicParams).toBe(false);
  });

  it("generates every project and refuses others", async () => {
    const page = await import("@/app/projects/[slug]/page");
    expect(page.generateStaticParams()).toEqual(projects.map(({ slug }) => ({ slug })));
    expect(page.dynamicParams).toBe(false);
  });

  it("has an image file for every project and service", () => {
    const paths = JSON.stringify({ projects, services }).match(/\/images\/[^"]+/g) ?? [];
    expect(paths.length).toBeGreaterThan(8);
    expect(paths.filter((path) => !existsSync(`public${path}`))).toEqual([]);
  });
});

describe("optional business details", () => {
  beforeEach(() => void vi.resetModules());

  it("renders nothing without contact details", () => {
    expect(renderToStaticMarkup(<ContactDetails contact={{}} />)).toBe("");
  });

  it("links only the details supplied", () => {
    const html = renderToStaticMarkup(<ContactDetails contact={{ phone: "(202) 555-0142" }} />);
    expect(html).toContain('href="tel:2025550142"');
    expect(html).not.toContain("mailto:");
  });

  it("shows credentials and profiles in the footer only when configured", async () => {
    const { siteConfig } = await import("@/config/site");
    const credential = { label: "Example license 0000" };
    const profile = { label: "Example profile", url: "https://example.com/profile" };
    const render = async (extra: object) => {
      vi.resetModules();
      vi.doMock("@/config/site", async (original) => ({ ...(await original<object>()), siteConfig: parseSiteConfig({ ...siteConfig, ...extra }) }));
      const { Footer } = await import("@/components/layout/footer");
      return renderToStaticMarkup(<Footer />);
    };
    const bare = await render({});
    expect(bare).not.toMatch(/tel:|mailto:|Example/);
    const full = await render({ verifiedCredentials: [credential], socialLinks: [profile] });
    expect(full).toContain(credential.label);
    expect(full).toContain(profile.url);
    vi.doUnmock("@/config/site");
  });
});

describe("accessible starting state", () => {
  it("marks one gallery filter as pressed and labels every sample", () => {
    const html = renderToStaticMarkup(<ProjectGallery projects={projects} />);
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html).toContain('role="status"');
    expect(html.match(/Illustrative/g)?.length).toBeGreaterThanOrEqual(projects.length);
  });

  it("uses a native disclosure for every question, closed at first", () => {
    const html = renderToStaticMarkup(<FaqList items={faqs} />);
    expect(html.match(/<details/g)).toHaveLength(faqs.length);
    expect(html.match(/<summary/g)).toHaveLength(faqs.length);
    expect(html).not.toMatch(/<details[^>]*\sopen/);
  });
});
