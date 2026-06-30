import type { ResearchRequest, ResearchResponse } from "../types.js";

function titleCase(value: string): string {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function buildMockResearch(request: ResearchRequest): ResearchResponse {
  const topic = titleCase(request.topic);
  const objective = request.objective ?? "identify near-term market potential";
  const geography = request.geography ?? "priority English-speaking markets";
  const audience = request.audience ?? "operations and strategy buyers";

  return {
    summary: `${topic} shows credible demand for teams trying to move from ad-hoc analysis to repeatable market intelligence. The strongest angle is to frame the product around ${objective} for ${audience} in ${geography}.`,
    opportunities: [
      `Position ${topic} as a faster alternative to spreadsheet-heavy research workflows.`,
      `Package market briefs and competitor watchlists for ${audience}.`,
      `Lead with a focused pilot in ${geography} before broadening the offer.`
    ],
    risks: [
      "Teams may question source quality if outputs feel too generic.",
      "Long sales cycles are likely when research budgets sit across multiple departments.",
      "Existing analyst workflows may be sticky unless onboarding is lightweight."
    ],
    competitors: [
      "Internal analyst teams using spreadsheets and slide decks",
      "Research automation startups with template-heavy output",
      "General-purpose AI assistants paired with manual fact-checking"
    ],
    nextSteps: [
      "Interview 5 target buyers to rank decision criteria.",
      "Run two positioning variants against the same sample brief.",
      "Track whether generated reports save enough analyst time to justify spend."
    ],
    sourceMode: "mock"
  };
}
