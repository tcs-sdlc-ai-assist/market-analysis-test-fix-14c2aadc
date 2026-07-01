import { execFileSync } from "node:child_process";
import path from "node:path";
import fs from "node:fs";

const SEARCH_BASE_DIR = process.env.SEARCH_BASE_DIR || process.cwd();

export function runSavedSearch(query: string, folder: string): string {
  const basePath = fs.realpathSync(SEARCH_BASE_DIR);
  const targetPath = fs.realpathSync(path.resolve(SEARCH_BASE_DIR, folder));
  const normalizedBase = basePath.endsWith(path.sep) ? basePath : basePath + path.sep;

  if (!targetPath.startsWith(normalizedBase) && targetPath !== basePath) {
    throw new Error("Invalid folder path: directory traversal detected");
  }

  return execFileSync("grep", ["-R", query, targetPath], {
    encoding: "utf8"
  });
}
