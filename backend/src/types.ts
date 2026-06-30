export interface ResearchRequest {
  topic: string;
  objective?: string;
  geography?: string;
  audience?: string;
}

export interface ResearchResponse {
  summary: string;
  opportunities: string[];
  risks: string[];
  competitors: string[];
  nextSteps: string[];
  sourceMode: "mock" | "openai";
}

export interface RuntimeConfig {
  port: number;
  useMockAi: boolean;
  openAiApiKey: string;
  openAiBaseUrl: string;
  openAiModel: string;
}
