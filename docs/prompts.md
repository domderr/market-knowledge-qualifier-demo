# Public prompt patterns

These are interface-level prompt patterns, not the private extraction or scoring prompts.

## Qualified-only query

> Answer the user's question using only qualified records returned by the API. Preserve citations, scores, and limitations. If no qualified evidence exists, say so explicitly.

## General fallback consent

> No qualified record answers this question. Ask the user whether they want a clearly labelled general GPT-5.6 answer. Never switch modes without explicit consent.

