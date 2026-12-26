"use client";

import { useState } from "react";

type Result = {
  initial: { chatgpt: string; gemini: string; claude: string };
  debate: { chatgpt: string; gemini: string; claude: string };
  moderator: string;
  finalReport: string;
};

function ResultCard({ title, text }: { title: string; text: string }) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
      <h3 className="mb-3 text-lg font-bold text-cyan-300">{title}</h3>
      <p className="whitespace-pre-wrap text-sm leading-7 text-slate-200">{text}</p>
    </section>
  );
}

export default function Home() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function runAgents() {
    if (!question.trim() || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể chạy các AI.");
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Có lỗi xảy ra.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl space-y-8 px-5 py-10">
      <header className="text-center">
        <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-300">MULTI-AGENT WORKSPACE</p>
        <h1 className="text-4xl font-black sm:text-5xl">THREE AI AGENTS</h1>
        <p className="mt-3 text-slate-400">ChatGPT · Gemini · Claude cùng phân tích và phản biện</p>
      </header>

      <section className="rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-7">
        <label htmlFor="question" className="mb-3 block text-lg font-bold">Câu hỏi / nhiệm vụ</label>
        <textarea
          id="question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={6000}
          placeholder="Ví dụ: Phân tích nguyên nhân ùn tắc cảng và đề xuất giải pháp quản trị rủi ro..."
          className="min-h-40 w-full rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-cyan-400"
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">{question.length}/6000 ký tự · 3 phân tích + 3 phản biện + Moderator + tổng hợp</span>
          <button
            onClick={runAgents}
            disabled={loading || !question.trim()}
            className="rounded-xl bg-cyan-600 px-6 py-3 font-bold text-white hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? "Đang xử lý..." : "Khởi chạy 3 AI"}
          </button>
        </div>
        {loading && <p className="mt-4 text-sm text-cyan-300">Ba AI đang phân tích, sau đó sẽ phản biện và tổng hợp. Quá trình có thể mất một lúc.</p>}
        {error && <p role="alert" className="mt-4 whitespace-pre-wrap text-sm text-red-300">{error}</p>}
      </section>

      {result && (
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold">01 · Phân tích độc lập</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <ResultCard title="ChatGPT" text={result.initial.chatgpt} />
              <ResultCard title="Gemini" text={result.initial.gemini} />
              <ResultCard title="Claude" text={result.initial.claude} />
            </div>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl font-bold">02 · Phản biện chéo</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <ResultCard title="ChatGPT phản biện" text={result.debate.chatgpt} />
              <ResultCard title="Gemini phản biện" text={result.debate.gemini} />
              <ResultCard title="Claude phản biện" text={result.debate.claude} />
            </div>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl font-bold">03 · AI Moderator</h2>
            <ResultCard title="Đánh giá bất đồng và mức độ chắc chắn" text={result.moderator} />
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl font-bold">04 · Báo cáo tổng hợp</h2>
            <ResultCard title="Kết luận cuối cùng" text={result.finalReport} />
          </section>
        </div>
      )}
      <footer className="border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
        API keys được sử dụng ở phía máy chủ. Không nhập hoặc chia sẻ API key trong nội dung câu hỏi.
      </footer>
    </main>
  );
}
