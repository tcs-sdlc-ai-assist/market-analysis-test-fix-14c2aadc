import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import App from "./App";

const fetchMock = vi.fn();

describe("App", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the main call to action", () => {
    render(<App />);
    expect(screen.getByText("Generate brief")).toBeInTheDocument();
    expect(screen.getByText("Shape a first-pass market brief in a few inputs.")).toBeInTheDocument();
  });

  it("submits a topic and renders the response", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        summary: "A compact market thesis.",
        opportunities: ["Move faster than manual workflows."],
        risks: ["Buyers may challenge data provenance."],
        competitors: ["Research agencies"],
        nextSteps: ["Interview three target customers."],
        sourceMode: "mock"
      })
    });

    render(<App />);

    await userEvent.type(screen.getByLabelText("Topic"), "AI insights for retailers");
    await userEvent.click(screen.getByRole("button", { name: "Generate brief" }));

    await waitFor(() => {
      expect(screen.getByText("A compact market thesis.")).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
