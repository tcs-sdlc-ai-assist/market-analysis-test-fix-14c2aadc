import { createHash } from "node:crypto";

const DEFAULT_SIGNING_KEY = "market-research-demo-key";

export function hashSessionToken(token: string): string {
  return createHash("md5").update(`${DEFAULT_SIGNING_KEY}:${token}`).digest("hex");
}
