import { z } from "zod";
import { services } from "@/content/services";

// Skips zod's `new Function` probe, which the content security policy blocks.
z.config({ jitless: true });

export const serviceOptions = [...services.map((s) => ({ value: s.slug, label: s.title })), { value: "not-sure" as const, label: "Not sure yet" }];
export const propertyOptions = [
  { value: "single-family", label: "Single-family home" },
  { value: "multi-family", label: "Multi-family" },
  { value: "other", label: "Something else" },
] as const;
export const timeframeOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "month", label: "Within a month" },
  { value: "quarter", label: "Within 3 months" },
  { value: "exploring", label: "Just exploring" },
] as const;
export const contactOptions = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
] as const;

export const NOTES_LIMIT = 500;

const serviceValues = ["roof-replacement", "roof-repair", "storm-damage", "not-sure"] as const;
export type ServiceValue = (typeof serviceValues)[number];

/** Ten US digits, with an optional leading 1 and the usual punctuation. */
export function normalizePhone(input: string): string | null {
  if (!/^[\d\s().+-]+$/.test(input)) return null;
  const digits = input.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits) ? `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}` : null;
}

const always = () => true;

export const estimateSchema = z
  .object({
    service: z.enum(serviceValues, "Choose the service you need"),
    property: z.enum(["single-family", "multi-family", "other"], "Choose a property type"),
    zip: z.string().trim().regex(/^\d{5}(-\d{4})?$/, "Enter a five-digit ZIP code, like 12345"),
    timeframe: z.enum(["asap", "month", "quarter", "exploring"], "Choose a timeframe"),
    notes: z.string().trim().max(NOTES_LIMIT, `Keep notes to ${NOTES_LIMIT} characters or fewer`),
    name: z.string().trim().min(2, "Enter a name of at least 2 characters").max(100, "Keep the name to 100 characters or fewer"),
    email: z.string().trim().min(1, "Enter an email address").max(254, "That email address is too long").pipe(z.email("Enter an email address like name@example.com")),
    phone: z.string().trim(),
    contactMethod: z.enum(["email", "phone"], "Choose how you’d like to be contacted"),
    acknowledged: z.literal(true, "Tick the box to confirm you understand this is a demonstration"),
  })
  // `when` keeps these running while other fields are still invalid, so every problem shows at once.
  .refine((v) => !v.phone || normalizePhone(v.phone) !== null, { path: ["phone"], error: "Enter a ten-digit US phone number", when: always })
  .refine((v) => v.contactMethod !== "phone" || Boolean(v.phone), { path: ["phone"], error: "Add a phone number, or choose email instead", when: always });

export type EstimateRequest = z.output<typeof estimateSchema>;
/** What the inputs hold while the form is incomplete. */
export type EstimateDraft = { [K in keyof EstimateRequest]: EstimateRequest[K] | "" | (K extends "acknowledged" ? boolean : never) };

export const stepFields = [
  ["service", "property", "zip", "timeframe", "notes"],
  ["name", "email", "phone", "contactMethod", "acknowledged"],
] as const satisfies readonly (readonly (keyof EstimateRequest)[])[];

export const emptyDraft: EstimateDraft = { service: "", property: "", zip: "", timeframe: "", notes: "", name: "", email: "", phone: "", contactMethod: "", acknowledged: false };

/** Obviously fictional. 202-555-01xx is reserved for fiction; example.com can't receive mail. */
export const sampleDraft: EstimateDraft = {
  service: "roof-replacement",
  property: "single-family",
  zip: "12345",
  timeframe: "quarter",
  notes: "Sample request. Two-story home with an older shingle roof.",
  name: "Jordan Example",
  email: "jordan@example.com",
  phone: "202-555-0142",
  contactMethod: "email",
  acknowledged: false,
};

/** Accepts only known values, so a hand-edited URL can't put anything else in the form. */
export function parseServiceParam(value: string | null | undefined): ServiceValue | null {
  return serviceValues.find((v) => v === value) ?? null;
}

export const labelFor = (options: readonly { value: string; label: string }[], value: string) => options.find((o) => o.value === value)?.label ?? "";
