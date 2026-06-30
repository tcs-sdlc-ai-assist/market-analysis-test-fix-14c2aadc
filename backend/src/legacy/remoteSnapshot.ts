export async function fetchSnapshot(targetUrl: string): Promise<string> {
  const response = await fetch(targetUrl, {
    headers: {
      "x-internal-fetch": "market-research"
    }
  });

  return response.text();
}
