import { describe, expect, it, vi } from "vitest";
import { demoAdapter } from "@/lib/estimate-adapter";
import { estimateSchema, NOTES_LIMIT, normalizePhone, parseServiceParam, sampleDraft } from "@/lib/estimate-schema";

const valid = { ...sampleDraft, acknowledged: true };
const problems = (change: object) => {
  const result = estimateSchema.safeParse({ ...valid, ...change });
  return result.success ? [] : result.error.issues.map((issue) => issue.path.join("."));
};

describe("estimate schema", () => {
  it("accepts the sample details once acknowledged", () => {
    expect(problems({})).toEqual([]);
  });

  it.each(["service", "property", "zip", "timeframe", "name", "email", "contactMethod"])("requires %s", (field) => {
    expect(problems({ [field]: "" })).toContain(field);
  });

  it("requires the demonstration acknowledgement", () => {
    expect(problems({ acknowledged: false })).toEqual(["acknowledged"]);
  });

  it.each(["1234", "123456", "ABCDE", "12345-67"])("rejects ZIP %s", (zip) => expect(problems({ zip })).toEqual(["zip"]));
  it.each(["12345", "12345-6789", " 12345 "])("accepts ZIP %j", (zip) => expect(problems({ zip })).toEqual([]));
  it.each(["jordan", "jordan@", "@example.com", "a b@example.com"])("rejects email %s", (email) => expect(problems({ email })).toEqual(["email"]));

  it("limits notes", () => {
    expect(problems({ notes: "a".repeat(NOTES_LIMIT) })).toEqual([]);
    expect(problems({ notes: "a".repeat(NOTES_LIMIT + 1) })).toEqual(["notes"]);
  });

  it("needs a phone number only when phone is the preferred contact", () => {
    expect(problems({ phone: "", contactMethod: "email" })).toEqual([]);
    expect(problems({ phone: "", contactMethod: "phone" })).toEqual(["phone"]);
  });

  it("reports the phone alongside other problems", () => {
    expect(problems({ name: "", phone: "", contactMethod: "phone" })).toEqual(expect.arrayContaining(["name", "phone"]));
  });

  it("normalizes common US phone formats and rejects the rest", () => {
    for (const phone of ["2025550142", "(202) 555-0142", "+1 202.555.0142"]) expect(normalizePhone(phone)).toBe("202-555-0142");
    for (const phone of ["555-0142", "call me", "1234567890123"]) expect(normalizePhone(phone)).toBeNull();
  });
});

describe("service preselection", () => {
  it.each(["roof-replacement", "roof-repair", "storm-damage", "not-sure"])("accepts %s", (value) => expect(parseServiceParam(value)).toBe(value));
  it.each([null, undefined, "", "gutters", "Roof-Repair", "<script>"])("ignores %j", (value) => expect(parseServiceParam(value)).toBeNull());
});

describe("demo adapter", () => {
  it("resolves without touching network, storage or the console", async () => {
    const touched = vi.fn();
    const trap = new Proxy({}, { get: touched, set: () => (touched(), true) });
    vi.stubGlobal("fetch", touched);
    vi.stubGlobal("XMLHttpRequest", touched);
    vi.stubGlobal("WebSocket", touched);
    vi.stubGlobal("navigator", { sendBeacon: touched });
    for (const name of ["localStorage", "sessionStorage", "indexedDB", "document"]) vi.stubGlobal(name, trap);
    for (const level of ["log", "info", "warn", "error", "debug"] as const) vi.spyOn(console, level).mockImplementation(touched);
    await expect(demoAdapter.submit(estimateSchema.parse(valid))).resolves.toEqual({ status: "simulated" });
    expect(touched).not.toHaveBeenCalled();
  });

  it("rejects a request that skips validation", async () => {
    await expect(demoAdapter.submit({ ...valid, zip: "nope" } as never)).rejects.toThrow();
  });
});
