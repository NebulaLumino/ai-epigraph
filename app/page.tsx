"use client";

import { useState } from "react";

const SYSTEM_PROMPT = `You are a literary quotation specialist. Generate epigraph options for a book from literature, philosophy, poetry, or original compositions that resonate with the book's themes. Also generate heartfelt, witty, or poignant dedication options for different tones. Include attribution suggestions for literary quotes and explain why each epigraph fits the themes described.`;

export default function EpigraphPage() {
  const [themes, setThemes] = useState("");
  const [dedication, setDedication] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!themes && !dedication) {
      setError("Please enter themes or dedication sentiment.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Book Themes: ${themes}\nDedication Sentiment: ${dedication}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1
            className="text-4xl font-bold mb-2"
            style={{ color: "hsl(255, 70%, 60%)" }}
          >
            Epigraph & Dedication Generator
          </h1>
          <p className="text-gray-400">
            Generate epigraph options from literature and heartfelt or witty dedication lines for your book.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Book Themes
            </label>
            <textarea
              value={themes}
              onChange={(e) => setThemes(e.target.value)}
              placeholder="The central themes, emotional territory, or quotes that resonate with your book's soul..."
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-violet-600 transition-colors resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Dedication Sentiment (optional)
            </label>
            <textarea
              value={dedication}
              onChange={(e) => setDedication(e.target.value)}
              placeholder="Who the book is for, or the tone of dedication you want (heartfelt, witty, bittersweet, simple)..."
              rows={2}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-violet-600 transition-colors resize-none"
            />
          </div>
          {error && (
            <p className="text-sm" style={{ color: "hsl(255, 70%, 60%)" }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(255, 70%, 60%)" }}
          >
            {loading ? "Generating Epigraphs..." : "Generate Epigraphs & Dedications"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
                {output}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
