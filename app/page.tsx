"use client";

import { FormEvent, useState } from "react";
import { askMarketKnowledge } from "@/lib/api-client";
import type { AskResponse } from "@/lib/contracts";
import { exampleQuestions } from "@/lib/mock-data";

export default function Home() {
  const [question, setQuestion] = useState(exampleQuestions[0]);
  const [result, setResult] = useState<AskResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setError("");
    try {
      setResult(await askMarketKnowledge({ question: question.trim() }));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to query the service.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">MARKET KNOWLEDGE</p>
          <h1>Qualifier</h1>
          <p className="muted">Evidence before answers.</p>
        </div>
        <div className="status"><span /> Qualified Dataset Only</div>
        <section>
          <p className="label">EXAMPLE QUESTIONS</p>
          {exampleQuestions.map((item) => (
            <button className="example" key={item} onClick={() => setQuestion(item)}>{item}</button>
          ))}
        </section>
        <p className="disclaimer">Research validation only. Not financial advice.</p>
      </aside>

      <section className="workspace">
        <header>
          <div><p className="eyebrow">OPENAI BUILD WEEK</p><h2>Ask qualified market knowledge</h2></div>
          <span className="badge">PUBLIC DEMO</span>
        </header>

        <div className="conversation">
          {!result && !loading && (
            <div className="empty">
              <div className="mark">Q</div>
              <h3>Ask the evidence, not the internet.</h3>
              <p>Answers are grounded in strategies that passed deterministic reproducibility and out-of-sample checks.</p>
            </div>
          )}
          {loading && <div className="empty"><p>Querying the qualified dataset…</p></div>}
          {error && <p className="error">{error}</p>}
          {result && (
            <div className="answer">
              <p className="mode">{result.mode.replace("_", " ")}</p>
              <h3>Evidence-grounded answer</h3>
              <p>{result.answer}</p>
              {result.records.map((record) => (
                <article key={record.id}>
                  <div className="score"><strong>{record.oosReliabilityScore}</strong><span>OOS reliability</span></div>
                  <div>
                    <p className="classification">{record.classification}</p>
                    <h4>{record.strategyName}</h4>
                    <p>{record.summary}</p>
                    <p className="citation">{record.citations[0]?.sourceTitle}, p. {record.citations[0]?.page}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={submit}>
          <textarea aria-label="Question" value={question} onChange={(event) => setQuestion(event.target.value)} />
          <button disabled={loading || !question.trim()}>{loading ? "Checking…" : "Ask dataset"}</button>
        </form>
      </section>
    </main>
  );
}

