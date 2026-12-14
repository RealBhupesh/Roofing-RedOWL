import type { SiteMode } from "@/config/schema";
import { estimateSchema, type EstimateRequest } from "./estimate-schema";

/**
 * The boundary between the form and wherever requests end up.
 * A production adapter would post to a server handler that validates again, limits abuse and
 * resolves only once delivery is confirmed. None ships with v1.
 */
export interface EstimateAdapter {
  submit(request: EstimateRequest): Promise<{ status: "simulated" | "delivered" }>;
}

/** Validates, waits a moment, resolves. No network, no storage, no logging. */
export const demoAdapter: EstimateAdapter = {
  async submit(request) {
    estimateSchema.parse(request);
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { status: "simulated" };
  },
};

export function getEstimateAdapter(mode: SiteMode): EstimateAdapter {
  if (mode === "demo") return demoAdapter;
  throw new Error("No production estimate adapter exists yet. Build and test lead delivery first.");
}
