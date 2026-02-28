import React, { useState } from "react";
// Note: The top-level presentational Hero was removed in favor of
// `HeroWrapper` / `HeroInner` below which manage state and presentation.

// Local component state and handlers placed at bottom to limit diff noise
function HeroWrapper() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function handleAnalyze() {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const base = import.meta.env.VITE_API_BASE_URL || "";
      const res = await fetch(`${base}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoUrl: url }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Request failed: ${res.status}`);
      }
      const json = await res.json();
      setResult(json);
    } catch (e) {
      setError(e.message || String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <HeroInner
      url={url}
      setUrl={setUrl}
      loading={loading}
      handleAnalyze={handleAnalyze}
      result={result}
      error={error}
    />
  );
}

// Split presentational inner component to keep markup clear
function HeroInner({ url, setUrl, loading, handleAnalyze, result, error }) {
  return (
    <main className="relative min-h-[calc(100vh-64px)] grid-background flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/50 dark:bg-blue-900/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="max-w-4xl w-full text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-950 dark:text-white mb-6">
          Detect AI-Generated Code Instantly
        </h1>
        <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Paste a GitHub repository link and get an AI probability score in
          seconds. Built for high-stakes engineering teams.
        </p>
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-400 group-focus-within:text-primary dark:group-focus-within:text-white transition-colors"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
              </svg>
            </div>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full h-14 pl-12 pr-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-primary dark:focus:ring-white focus:border-transparent transition-all shadow-sm"
              placeholder="https://github.com/username/repository"
              type="text"
            />
            <button className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
          <button
            onClick={handleAnalyze}
            disabled={loading || !url}
            className="w-full h-14 bg-primary dark:bg-white text-white dark:text-black font-semibold rounded-xl hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? "Analyzing…" : "Analyze Repository"}
          </button>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          {result && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 border rounded-md text-left">
              <div className="font-semibold">AI Score: {result.aiScore}</div>
              <div>Confidence: {result.confidence}</div>
              <div className="mt-2">
                <div className="font-medium">Breakdown:</div>
                <ul className="list-disc ml-5">
                  {Object.entries(result.breakdown).map(([k, v]) => (
                    <li key={k}>
                      {k}: {v}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <span className="material-symbols-outlined text-gray-300">
          keyboard_double_arrow_down
        </span>
      </div>
    </main>
  );
}

export default HeroWrapper;
