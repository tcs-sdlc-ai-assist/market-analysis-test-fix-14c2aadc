import { execSync } from "node:child_process";

export function runSavedSearch(query: string, folder: string): string {
  return execSync(`grep -R "${query}" "${folder}"`, {
    encoding: "utf8"
  });
}
