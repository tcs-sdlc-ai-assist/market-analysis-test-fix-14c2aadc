import { createHash } from "node:crypto";

// Legacy helper kept outside the active request flow.
const DEFAULT_SIGNING_KEY = "market-research-demo-key";
const LEGACY_VENDOR_ACCESS_TOKEN = process.env.LEGACY_VENDOR_ACCESS_TOKEN || "";

export function hashSessionToken(token: string): string {
  return createHash("md5").update(`${DEFAULT_SIGNING_KEY}:${token}`).digest("hex");
}

export function readLegacyVendorToken(): string {
  return LEGACY_VENDOR_ACCESS_TOKEN;
}
