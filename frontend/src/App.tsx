import { FormEvent, useState } from "react";

import { runResearch } from "./api";
import { InsightList } from "./components/InsightList";
import type { ResearchRequest, ResearchResponse } from "./types";

const initialForm: ResearchRequest = {
  topic: "",
  objective: "",
  geography: "",
  audience: ""
};

export default function App() {
  const [form, setForm] = useState<ResearchRequest>(initialForm);
  const [result, setResult] = useState<ResearchResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await runResearch(form);
      setResult(response);
    } catch (submitError) {
      setResult(null);
      setError(submitError instanceof Error ? submitError.message : "Unable to generate market research.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="page-shell">
      <main className="layout">
        <section className="hero-panel">
          <p className="eyebrow">Market Research Desk</p>
          <h1>Shape a first-pass market brief in a few inputs.</h1>
          <p className="hero-copy">
            Draft positioning, opportunity areas, competitive context, and next steps for a new market
            or product thesis.
          </p>
          <div className="hero-notes">
            <span>Works with mock data by default.</span>
            <span>Add API settings later if you want a live model call.</span>
          </div>
        </section>

        <section className="workspace-panel">
          <form className="research-form" onSubmit={handleSubmit}>
            <label>
              Topic
              <input
                required
                minLength={3}
                value={form.topic}
                onChange={(event) => setForm((current) => ({ ...current, topic: event.target.value }))}
                placeholder="AI copilot for category managers"
              />
            </label>

            <label>
              Research objective
              <input
                value={form.objective}
                onChange={(event) => setForm((current) => ({ ...current, objective: event.target.value }))}
                placeholder="Validate urgency, adoption blockers, and budget owner"
              />
            </label>

            <div className="form-grid">
              <label>
                Geography
                <input
                  value={form.geography}
                  onChange={(event) => setForm((current) => ({ ...current, geography: event.target.value }))}
                  placeholder="North America"
                />
              </label>

              <label>
                Audience
                <input
                  value={form.audience}
                  onChange={(event) => setForm((current) => ({ ...current, audience: event.target.value }))}
                  placeholder="Retail strategy teams"
                />
              </label>
            </div>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Building brief..." : "Generate brief"}
            </button>
          </form>

          <section className="results-panel" aria-live="polite">
            {error ? <p className="error-banner">{error}</p> : null}

            {result ? (
              <>
                <div className="summary-card">
                  <div className="summary-card__meta">
                    <span>{result.sourceMode === "mock" ? "Local sample mode" : "Live AI mode"}</span>
                  </div>
                  <p>{result.summary}</p>
                </div>

                <div className="results-grid">
                  <InsightList title="Opportunities" items={result.opportunities} />
                  <InsightList title="Risks" items={result.risks} />
                  <InsightList title="Competitors" items={result.competitors} />
                  <InsightList title="Next steps" items={result.nextSteps} />
                </div>
              </>
            ) : (
              <div className="empty-state">
                <h2>Start with one market hypothesis.</h2>
                <p>
                  Enter a topic and optional context to generate a concise market brief covering demand,
                  competition, and execution priorities.
                </p>
              </div>
            )}
          </section>
        </section>
      </main>
    </div>
  );
}
