"use client";

import { useState } from "react";

type Photo = {
  id: string;
  fileUrl: string;
  thumbnailUrl: string | null;
  roomType: string | null;
  publicAreaType: string | null;
  tags: string[];
};

type AskResult = {
  answer?: string;
  photos?: Photo[];
  error?: string;
};

export default function AskSoroi() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AskResult | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!question.trim() || loading) return;

    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data: AskResult = await res.json();
      setResult(res.ok ? data : { error: data.error ?? "Something went wrong." });
    } catch {
      setResult({ error: "Couldn't reach the assistant. Try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mb-12">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything about a Soroi property — rooms, brand facts, photos…"
          className="flex-1 rounded-xl border border-parchment-line bg-white px-4 py-3 text-sm text-ink placeholder:text-taupe focus:outline-none focus:ring-2 focus:ring-bronze dark:border-taupe dark:bg-tsavo-earth dark:text-parchment"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="shrink-0 rounded-xl bg-tsavo-earth px-5 py-3 text-sm font-medium text-parchment transition-opacity hover:opacity-90 disabled:opacity-40 dark:bg-bronze dark:text-ink"
        >
          {loading ? "Asking…" : "Ask"}
        </button>
      </form>

      {result && (
        <div className="mt-4 rounded-2xl border border-parchment-line bg-white p-5 dark:border-taupe dark:bg-tsavo-earth">
          {result.error ? (
            <p className="text-sm text-burgundy dark:text-terracotta">{result.error}</p>
          ) : (
            <>
              <p className="whitespace-pre-wrap text-sm leading-6 text-ink dark:text-parchment">
                {result.answer}
              </p>
              {result.photos && result.photos.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {result.photos.slice(0, 8).map((photo) => (
                    <a
                      key={photo.id}
                      href={photo.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden rounded-lg border border-parchment-line dark:border-taupe"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.thumbnailUrl ?? photo.fileUrl}
                        alt={photo.roomType ?? photo.publicAreaType ?? "Soroi property photo"}
                        className="aspect-square w-full object-cover"
                      />
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
