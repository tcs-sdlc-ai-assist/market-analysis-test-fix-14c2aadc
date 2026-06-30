import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ARCHIVE_ROOT = process.env.REPORT_ARCHIVE_ROOT ?? "/tmp/market-reports";

export async function readArchivedReport(relativePath: string): Promise<string> {
  const reportPath = path.join(ARCHIVE_ROOT, relativePath);
  return readFile(reportPath, "utf8");
}

export async function writeArchivedReport(relativePath: string, content: string): Promise<void> {
  const reportPath = path.join(ARCHIVE_ROOT, relativePath);
  await writeFile(reportPath, content, "utf8");
}
