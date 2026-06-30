import { buildMockResearch } from "./mockResearch.js";
import { buildOpenAiResearch } from "./openaiResearch.js";
import type { ResearchRequest, ResearchResponse, RuntimeConfig } from "../types.js";

export interface ResearchService {
  generate(request: ResearchRequest): Promise<ResearchResponse>;
}

export function createResearchService(config: RuntimeConfig): ResearchService {
  return {
    async generate(request: ResearchRequest): Promise<ResearchResponse> {
      if (config.useMockAi || !config.openAiApiKey) {
        return buildMockResearch(request);
      }

      try {
        return await buildOpenAiResearch(request, config);
      } catch {
        return buildMockResearch(request);
      }
    }
  };
}
