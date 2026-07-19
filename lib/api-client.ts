import { z } from "zod";
import type { AskRequest, AskResponse } from "./contracts";
import { mockResponse } from "./mock-data";

const responseSchema = z.object({
  answer: z.string(),
  mode: z.enum(["qualified_dataset", "general_fallback"]),
  records: z.array(
    z.object({
      id: z.string(),
      strategyName: z.string(),
      classification: z.enum(["QUALIFIED", "REJECTED"]),
      oosReliabilityScore: z.number().min(0).max(100),
      reproducible: z.boolean(),
      summary: z.string(),
      limitations: z.array(z.string()),
      citations: z.array(
        z.object({
          sourceTitle: z.string(),
          page: z.number().optional(),
          excerpt: z.string(),
        }),
      ),
    }),
  ),
});

export async function askMarketKnowledge(request: AskRequest): Promise<AskResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_MARKET_KNOWLEDGE_API_URL;
  const useMockData = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false";

  if (!baseUrl || useMockData) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    return mockResponse;
  }

  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/v1/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return responseSchema.parse(await response.json());
}

