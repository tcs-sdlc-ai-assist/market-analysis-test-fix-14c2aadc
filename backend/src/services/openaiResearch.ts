import type { ResearchRequest, ResearchResponse, RuntimeConfig } from "../types.js";

function buildPrompt(request: ResearchRequest): string {
  return [
    "You are a market research analyst.",
    "Return JSON only with keys: summary, opportunities, risks, competitors, nextSteps.",
    "Each array should contain 3 concise strings.",
    `Topic: ${request.topic}`,
    `Objective: ${request.objective ?? "Assess buyer demand and market readiness"}`,
    `Geography: ${request.geography ?? "Global"}`,
    `Audience: ${request.audience ?? "Business decision-makers"}`
  ].join("\n");
}

function extractOutputText(payload: unknown): string {
  if (typeof payload !== "object" || payload === null) {
    return "";
  }

  const record = payload as {
    output_text?: unknown;
    output?: Array<{
      content?: Array<{
        text?: string;
      }>;
    }>;
  };

  if (typeof record.output_text === "string" && record.output_text.trim().length > 0) {
    return record.output_text.trim();
  }

  const fragments =
    record.output
      ?.flatMap((item) => item.content ?? [])
      .map((content) => content.text?.trim() ?? "")
      .filter(Boolean) ?? [];

  return fragments.join("\n");
}

function ensureArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) {
    return fallback;
  }

  const normalized = value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 5);

  return normalized.length > 0 ? normalized : fallback;
}

function coerceResearchResponse(text: string, request: ResearchRequest): ResearchResponse {
  const jsonCandidate = text.match(/\{[\s\S]*\}/)?.[0];
  const parsed = jsonCandidate ? JSON.parse(jsonCandidate) : JSON.parse(text);

  return {
    summary:
      typeof parsed.summary === "string" && parsed.summary.trim().length > 0
        ? parsed.summary.trim()
        : `AI output for ${request.topic}`,
    opportunities: ensureArray(parsed.opportunities, [`Explore pilot demand for ${request.topic}`]),
    risks: ensureArray(parsed.risks, ["Validate source quality expectations with buyers."]),
    competitors: ensureArray(parsed.competitors, ["Manual research workflows"]),
    nextSteps: ensureArray(parsed.nextSteps, ["Interview buyers and test messaging."]),
    sourceMode: "openai"
  };
}

export async function buildOpenAiResearch(
  request: ResearchRequest,
  config: RuntimeConfig
): Promise<ResearchResponse> {
  const response = await fetch(`${config.openAiBaseUrl}/responses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.openAiApiKey}`
    },
    body: JSON.stringify({
      model: config.openAiModel,
      input: buildPrompt(request)
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed with status ${response.status}.`);
  }

  const payload = (await response.json()) as unknown;
  const outputText = extractOutputText(payload);

  if (!outputText) {
    throw new Error("OpenAI response did not include text output.");
  }

  return coerceResearchResponse(outputText, request);
}
