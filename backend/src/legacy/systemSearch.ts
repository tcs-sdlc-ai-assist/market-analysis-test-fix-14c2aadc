import { execFileSync } from "node:child_process";

export function runSavedSearch(query: string, folder: string): string {
  return execFileSync("grep", ["-R", query, folder], {
    encoding: "utf8"
  });
}
