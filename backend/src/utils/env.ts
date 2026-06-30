import "dotenv/config";

import type { RuntimeConfig } from "../types.js";

function normalizeBaseUrl(value: string): string {
  return value.replace(/\/+$/, "");
}

export function readConfig(source: NodeJS.ProcessEnv = process.env): RuntimeConfig {
  const parsedPort = Number(source.PORT ?? "3001");

  return {
    port: Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 3001,
    useMockAi: source.USE_MOCK_AI !== "false",
    openAiApiKey: source.OPENAI_API_KEY?.trim() ?? "",
    openAiBaseUrl: normalizeBaseUrl(source.OPENAI_BASE_URL?.trim() || "https://api.openai.com/v1"),
    openAiModel: source.OPENAI_MODEL?.trim() || "gpt-5.4-mini"
  };
}
