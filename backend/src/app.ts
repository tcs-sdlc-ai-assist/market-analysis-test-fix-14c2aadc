import cors from "cors";
import express from "express";

import { createResearchRouter } from "./routes/research.js";
import type { RuntimeConfig } from "./types.js";

export function createApp(config: RuntimeConfig) {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_request, response) => {
    response.json({
      status: "ok",
      mockMode: config.useMockAi || !config.openAiApiKey
    });
  });

  app.use("/api/research", createResearchRouter(config));

  return app;
}
