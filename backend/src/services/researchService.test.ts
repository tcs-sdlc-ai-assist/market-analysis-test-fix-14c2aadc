import { describe, expect, it, vi } from "vitest";

import { createResearchService } from "./researchService.js";
import type { RuntimeConfig } from "../types.js";

const baseConfig: RuntimeConfig = {
  port: 3001,
  useMockAi: false,
  openAiApiKey: "test-key",
  openAiBaseUrl: "https://api.openai.com/v1",
  openAiModel: "gpt-5.4-mini"
};

describe("research service", () => {
  it("falls back to mock results when AI calls fail", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 401
      })
    );

    const service = createResearchService(baseConfig);
    const result = await service.generate({
      topic: "AI analyst assistant"
    });

    expect(result.sourceMode).toBe("mock");
    expect(result.summary).toContain("Ai Analyst Assistant");
  });

  it("uses mock mode when configured explicitly", async () => {
    const service = createResearchService({
      ...baseConfig,
      useMockAi: true,
      openAiApiKey: ""
    });

    const result = await service.generate({
      topic: "regional retail pricing"
    });

    expect(result.sourceMode).toBe("mock");
  });
});
