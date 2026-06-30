import request from "supertest";
import { describe, expect, it } from "vitest";

import { createApp } from "./app.js";
import type { RuntimeConfig } from "./types.js";

const testConfig: RuntimeConfig = {
  port: 3001,
  useMockAi: true,
  openAiApiKey: "",
  openAiBaseUrl: "https://api.openai.com/v1",
  openAiModel: "gpt-5.4-mini"
};

describe("backend app", () => {
  it("returns health status", async () => {
    const app = createApp(testConfig);
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      status: "ok",
      mockMode: true
    });
  });

  it("returns mock research data", async () => {
    const app = createApp(testConfig);
    const response = await request(app).post("/api/research").send({
      topic: "market intelligence copilots",
      objective: "test buyer demand"
    });

    expect(response.status).toBe(200);
    expect(response.body.sourceMode).toBe("mock");
    expect(response.body.summary).toContain("Market Intelligence Copilots");
  });
});
