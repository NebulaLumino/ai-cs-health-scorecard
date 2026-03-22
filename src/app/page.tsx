"use client";
import { useState } from "react";

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-lg font-bold text-white mt-6 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-amber-300 mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (trimmed.startsWith("🟢") || trimmed.startsWith("🟡") || trimmed.startsWith("🔴")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed}</li>;
    if (/^\|.+\|$/.test(trimmed)) return <div key={i} className="text-slate-300 text-xs font-mono overflow-x-auto my-0.5">{trimmed}</div>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [customerName, setCustomerName] = useState("");
  const [product, setProduct] = useState("");
  const [usageMetrics, setUsageMetrics] = useState("");
  const [supportTickets, setSupportTickets] = useState("");
  const [npsScore, setNpsScore] = useState("");
  const [renewalDate, setRenewalDate] = useState("");
  const [expansionSignals, setExpansionSignals] = useState("");
  const [executiveEngagement, setExecutiveEngagement] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!customerName.trim() || !product.trim()) { setError("Customer name and product are required."); return; }
    setLoading(true); setError(""); setResult(""); setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName, product, usageMetrics, supportTickets, npsScore, renewalDate, expansionSignals, executiveEngagement }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result); setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-green-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">💚</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI CS Health Scorecard Generator</h1>
            <p className="text-xs text-slate-400">Health scoring · Risk indicators · DeepSeek</p>
          </div>
        </div>
      </header>
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Customer Data</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs text-slate-400 mb-1">Customer Name</label>
              <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Acme Corp"
                className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-slate-500" /></div>
            <div><label className="block text-xs text-slate-400 mb-1">Product</label>
              <input value={product} onChange={e => setProduct(e.target.value)} placeholder="Enterprise Plan"
                className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-slate-500" /></div>
          </div>
          <div><label className="block text-xs text-slate-400 mb-1">Usage Metrics <span className="text-slate-500">(optional)</span></label>
            <textarea value={usageMetrics} onChange={e => setUsageMetrics(e.target.value)} rows={2}
              placeholder="e.g., DAU/MAU 45%, 8/12 features adopted, avg session 22 min"
              className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-slate-500 resize-none" /></div>
          <div><label className="block text-xs text-slate-400 mb-1">Support Ticket History <span className="text-slate-500">(optional)</span></label>
            <textarea value={supportTickets} onChange={e => setSupportTickets(e.target.value)} rows={2}
              placeholder="e.g., 3 P2 tickets last month, 1 unresolved P1, avg CSAT 3.8/5"
              className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-slate-500 resize-none" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs text-slate-400 mb-1">NPS Score <span className="text-slate-500">(optional)</span></label>
              <input value={npsScore} onChange={e => setNpsScore(e.target.value)} placeholder="e.g., 8, or Promoter/Passive/Detractor"
              className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-slate-500" /></div>
            <div><label className="block text-xs text-slate-400 mb-1">Renewal Date <span className="text-slate-500">(optional)</span></label>
              <input value={renewalDate} onChange={e => setRenewalDate(e.target.value)} placeholder="e.g., March 2026"
              className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-slate-500" /></div>
          </div>
          <div><label className="block text-xs text-slate-400 mb-1">Expansion Signals <span className="text-slate-500">(optional)</span></label>
            <input value={expansionSignals} onChange={e => setExpansionSignals(e.target.value)} placeholder="e.g., 3 new team members added, exploring enterprise tier"
              className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-slate-500" /></div>
          <div><label className="block text-xs text-slate-400 mb-1">Executive Engagement <span className="text-slate-500">(optional)</span></label>
            <input value={executiveEngagement} onChange={e => setExecutiveEngagement(e.target.value)} placeholder="e.g., QBR every quarter, executive sponsor = VP Sales"
              className="w-full bg-slate-800 border border-white/10 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-slate-500" /></div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={generate} disabled={loading}
            className="w-full bg-green-600 hover:bg-green-500 disabled:bg-green-800 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
            {loading ? "⚙️ Generating Scorecard..." : "💚 Generate Health Scorecard"}</button>
        </div>
        {done && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Health Scorecard</h2>
              <button onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs text-green-400 hover:text-green-300 border border-green-500/30 px-3 py-1 rounded-lg">📋 Copy</button>
            </div>
            <div className="space-y-1">{renderMarkdown(result)}</div>
          </div>)}
      </div>
    </main>
  );
}
