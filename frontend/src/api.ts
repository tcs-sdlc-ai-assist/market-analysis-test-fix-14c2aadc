import type { ResearchRequest, ResearchResponse } from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim() || "http://localhost:3001";

export async function runResearch(input: ResearchRequest): Promise<ResearchResponse> {
  const response = await fetch(`${API_BASE_URL}/api/research`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(input)
  });

  const payload = (await response.json()) as ResearchResponse | { error?: string };

  if (!response.ok) {
    throw new Error("error" in payload && payload.error ? payload.error : "Unable to generate research.");
  }

  return payload as ResearchResponse;
}
