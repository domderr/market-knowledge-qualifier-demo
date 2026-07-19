export type EvidenceCitation = {
  sourceTitle: string;
  page?: number;
  excerpt: string;
};

export type QualifiedRecord = {
  id: string;
  strategyName: string;
  classification: "QUALIFIED" | "REJECTED";
  oosReliabilityScore: number;
  reproducible: boolean;
  summary: string;
  limitations: string[];
  citations: EvidenceCitation[];
};

export type AskRequest = {
  question: string;
  allowGeneralKnowledge?: boolean;
};

export type AskResponse = {
  answer: string;
  mode: "qualified_dataset" | "general_fallback";
  records: QualifiedRecord[];
};

