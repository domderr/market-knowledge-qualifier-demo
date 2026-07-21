# Market Knowledge Qualifier — Public Demo

Market Knowledge Qualifier turns trading-strategy papers into a queryable collection of statistically qualified knowledge. The public demo exposes a ChatGPT-style interface, typed API client, safe mock records, example questions, and system architecture. The proprietary validation engine and real datasets remain behind a private HTTPS API.

## Live judge demo

Open the credential-free demo at:

https://domderr.github.io/market-knowledge-qualifier-demo/

The hosted demo runs in mock mode and does not require an account, API key, private backend, installation, or local build.

## Why this repository is public

Judges can inspect and run the complete presentation layer without receiving proprietary source documents, internal prompts, market datasets, credentials, or the validation and backtesting implementation.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. Mock mode is enabled by default and requires no credentials.

To use an authorized backend:

```bash
cp .env.example .env.local
```

Then set:

```text
NEXT_PUBLIC_MARKET_KNOWLEDGE_API_URL=https://your-api.example.com
NEXT_PUBLIC_USE_MOCK_DATA=false
```

## Testing path for judges

1. Open the live judge demo above.
2. Select an example question in the left sidebar.
3. Submit it and inspect the OOS Reliability Score, classification, citation, and limitations.
4. Review `docs/architecture.md`, `docs/example-queries.md`, and `docs/prompts.md`.

To run the same demo locally, follow the instructions above. Mock mode is enabled by default and requires no credentials.

Supported platforms: Windows, macOS, and Linux with Node.js 20+ and pnpm.

## Codex and GPT-5.6

Codex was the primary engineering collaborator used to narrow the product from a broad ingestion concept to a testable PDF-first beta, implement the frontend and API boundary, build deterministic validation tests, audit the Devpost narrative, and separate public demonstration code from the proprietary core. Key decisions made with Codex included qualified-only retrieval, explicit consent before general-model fallback, strict rejection of incomplete or intraday strategies, and a single transparent OOS Reliability Score.

GPT-5.6 is used in the private service for structured extraction of executable strategy rules from source text and for the explicitly labelled general-knowledge fallback. Deterministic validation, scoring, and backtesting remain code-driven; GPT-5.6 does not decide whether a record passes qualification.

## Public/private boundary

This repository contains only:

- ChatGPT-style GUI;
- typed API client and public contracts;
- mock data;
- architecture and example queries;
- public prompt patterns;
- media placeholders.

It does not contain real source papers, qualified datasets, internal prompts, credentials, scoring implementation, or backtesting code.

## Related repositories

- Public SDK: `https://github.com/domderr/market-knowledge-sdk`
- Proprietary core: private repository, not linked publicly

## Responsible use

This project produces research-validation metadata. It is not financial advice and does not guarantee future performance.

## License

MIT

