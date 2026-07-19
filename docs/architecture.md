# Public demo architecture

```mermaid
flowchart TD
  B[Browser] -->|HTTPS /v1/ask| D[Public Next.js demo]
  D -->|Typed JSON over HTTPS| A[Private Market Knowledge API]
  A --> Q[Qualified dataset]
  A --> V[Validation and backtest engine]
  A --> L[GPT-5.6 extraction and fallback]
  A --> DB[(Private database)]
```

The public application knows only the documented request and response shapes. Validation rules, prompts, source documents, historical datasets, credentials, and backtesting implementation remain behind the private API boundary.

For local review, the demo defaults to deterministic mock data. Set `NEXT_PUBLIC_USE_MOCK_DATA=false` and provide `NEXT_PUBLIC_MARKET_KNOWLEDGE_API_URL` to connect an authorized backend.

