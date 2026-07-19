import type { AskResponse } from "./contracts";

export const exampleQuestions = [
  "Which qualified strategies use a long-term trend filter?",
  "Why was the intraday breakout strategy rejected?",
  "Show the evidence and limitations for the highest-scoring record.",
];

export const mockResponse: AskResponse = {
  answer:
    "The qualified dataset contains one daily trend-filter strategy with complete entry and exit rules. Its score reflects reproducibility and a deterministic rolling one-year out-of-sample test.",
  mode: "qualified_dataset",
  records: [
    {
      id: "demo-qualified-001",
      strategyName: "Daily 200-Day Moving Average Trend Filter",
      classification: "QUALIFIED",
      oosReliabilityScore: 74,
      reproducible: true,
      summary: "A daily close-based trend filter evaluated on an independent OOS window.",
      limitations: [
        "Daily data only",
        "Historical validation does not imply future profitability",
        "Demo record uses mock data",
      ],
      citations: [
        {
          sourceTitle: "Demo research paper",
          page: 3,
          excerpt: "Enter when the daily close is above the 200-day moving average.",
        },
      ],
    },
  ],
};

