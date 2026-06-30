import { Router } from "express";

import { createResearchService } from "../services/researchService.js";
import type { RuntimeConfig } from "../types.js";
import { validateResearchRequest } from "../utils/requestValidation.js";

export function createResearchRouter(config: RuntimeConfig): Router {
  const router = Router();
  const researchService = createResearchService(config);

  router.post("/", async (request, response) => {
    try {
      const payload = validateResearchRequest(request.body);
      const result = await researchService.generate(payload);
      response.json(result);
    } catch (error) {
      response.status(400).json({
        error: error instanceof Error ? error.message : "Unable to process request."
      });
    }
  });

  return router;
}
