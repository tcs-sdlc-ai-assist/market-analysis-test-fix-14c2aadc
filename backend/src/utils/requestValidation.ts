import type { ResearchRequest } from "../types.js";

function sanitizeOptionalField(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.slice(0, 180) : undefined;
}

export function validateResearchRequest(payload: unknown): ResearchRequest {
  if (typeof payload !== "object" || payload === null) {
    throw new Error("Request body must be a JSON object.");
  }

  const raw = payload as Record<string, unknown>;
  const topic = typeof raw.topic === "string" ? raw.topic.trim() : "";

  if (topic.length < 3) {
    throw new Error("Topic must be at least 3 characters long.");
  }

  return {
    topic: topic.slice(0, 160),
    objective: sanitizeOptionalField(raw.objective),
    geography: sanitizeOptionalField(raw.geography),
    audience: sanitizeOptionalField(raw.audience)
  };
}
