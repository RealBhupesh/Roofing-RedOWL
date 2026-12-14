import { z } from "zod";

const hex = z.string().regex(/^#[0-9a-f]{6}$/i, "Use a six-digit hex colour");

const base = z.object({
  businessName: z.string().min(2),
  /** Wordmark, split so the descriptor can be set smaller. */
  wordmark: z.object({ name: z.string().min(1), descriptor: z.string().min(1) }),
  tagline: z.string().min(1),
  siteUrl: z.url().optional(),
  primaryCta: z.object({ label: z.string().min(1), href: z.string().startsWith("/") }),
  trade: z.enum(["roofing", "remodeling", "hvac", "plumbing", "other"]),
  locale: z.enum(["en-US", "en-GB", "en-AU", "en-CA"]),
  /** Verified coverage only. The demo leaves this empty and shows a labelled example instead. */
  serviceAreas: z.array(z.string().min(1)),
  contact: z.object({
    phone: z.string().regex(/^\+?[\d\s().-]{7,20}$/).optional(),
    email: z.email().optional(),
    address: z.string().min(5).optional(),
  }),
  verifiedCredentials: z.array(z.object({ label: z.string().min(1), source: z.string().optional() })),
  socialLinks: z.array(z.object({ label: z.string().min(1), url: z.url() })),
  brand: z.object({ primary: hex, accent: hex, background: hex, logoPath: z.string().startsWith("/").optional() }),
  agency: z.object({ name: z.string(), url: z.url() }),
});

const demo = base.extend({ mode: z.literal("demo") });

/** Production fails closed: every one of these must be supplied before a build succeeds. */
const production = base.extend({
  mode: z.literal("production"),
  siteUrl: z.url().refine((u) => u.startsWith("https://"), "Production needs an https:// site URL"),
  serviceAreas: z.array(z.string().min(1)).min(1, "List at least one verified service area"),
  contact: z.object({
    phone: z.string().regex(/^\+?[\d\s().-]{7,20}$/, "Add a verified phone number"),
    email: z.email("Add a verified contact email"),
    address: z.string().min(5).optional(),
  }),
  approvals: z.object({
    content: z.literal(true, "The client must approve the content"),
    imagery: z.literal(true, "Replace illustrative projects with the client's approved work"),
    privacyNotice: z.literal(true, "The client must approve the privacy notice"),
    leadDeliveryTested: z.literal(true, "Lead delivery must be built and tested end to end"),
  }),
});

const schema = z.discriminatedUnion("mode", [demo, production]);

export type SiteConfig = z.infer<typeof schema>;
export type SiteMode = SiteConfig["mode"];

export function parseSiteConfig(input: unknown): SiteConfig {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  throw new Error(`Site configuration is not valid, so the build stopped.\n${z.prettifyError(result.error)}`);
}
