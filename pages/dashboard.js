import { useState } from "react";

export default function Dashboard() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult("");
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      if (res.ok) setResult(data.result);
      else setError(data.error || "Something went wrong");
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">SociaBoost AI — Dashboard</h1>
          <a href="/" className="px-4 py-2 rounded-lg bg-gray-900 text-white">Home</a>
        </header>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block text-sm font-medium">Describe the post you want</label>
          <textarea
            className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            rows={6}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Write a catchy Instagram caption for a coffee brand announcing a new caramel latte."
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Generating..." : "Generate with AI"}
          </button>
        </form>

        {(result || error) && (
          <div className="mt-8 p-4 rounded-xl bg-white shadow">
            {result && (
              <div>
                <div className="text-sm font-semibold mb-2">AI Output</div>
                <pre className="whitespace-pre-wrap">{result}</pre>
              </div>
            )}
            {error && (
              <div className="text-red-600">{error}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
