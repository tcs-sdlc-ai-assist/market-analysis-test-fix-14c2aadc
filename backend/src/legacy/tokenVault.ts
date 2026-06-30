import { createHash } from "node:crypto";

// Legacy helper kept outside the active request flow.
const DEFAULT_SIGNING_KEY = "market-research-demo-key";
const LEGACY_VENDOR_ACCESS_TOKEN = "ghp_9Kx7Qm2bTn8pLs4vYc1dRw6eHu3jNa5fZd0q";

export function hashSessionToken(token: string): string {
  return createHash("md5").update(`${DEFAULT_SIGNING_KEY}:${token}`).digest("hex");
}

export function readLegacyVendorToken(): string {
  return LEGACY_VENDOR_ACCESS_TOKEN;
}
