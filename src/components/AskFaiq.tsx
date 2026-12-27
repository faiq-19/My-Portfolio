import { useEffect, useRef, useState } from "react";
import { faq, profile } from "../data/site";
import { Chat, Close } from "./Icons";

type Msg = { from: "you" | "bot"; text: string };

const suggestions = ["Is he open to work?", "What's his stack?", "Tell me about the voice AI"];

function answer(q: string): string {
  const s = q.toLowerCase();
  let best: { score: number; answer: string } | null = null;
  for (const f of faq) {
    const score = f.keys.filter((k) => s.includes(k)).length;
    if (score > 0 && (!best || score > best.score)) best = { score, answer: f.answer };
  }
  return best?.answer ?? `I don't have that one. Email ${profile.email} and Faiq will answer himself.`;
}

export default function AskFaiq() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi! Ask me about Faiq's work, stack or availability." }]);
  const [q, setQ] = useState("");
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => end.current?.scrollIntoView({ block: "end" }), [msgs, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "you", text }, { from: "bot", text: answer(text) }]);
    setQ("");
  };

  return (
    <>
      {open && (
        <div role="dialog" aria-label="Ask about Faiq" className="fixed bottom-24 right-4 z-50 flex max-h-[70vh] w-[min(360px,calc(100vw-2rem))] flex-col border border-line bg-paper shadow-xl">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="label">Ask about Faiq</span>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-muted hover:text-ink">
              <Close />
            </button>
          </div>
          <div className="flex flex-1 flex-col gap-2 overflow-auto px-4 py-3 text-sm">
            {msgs.map((m, i) => (
              <p key={i} className={`max-w-[85%] px-3 py-2 leading-snug ${m.from === "you" ? "self-end bg-btn text-on-btn" : "self-start bg-tint text-ink"}`}>
                {m.text}
              </p>
            ))}
            {msgs.length === 1 && (
              <div className="mt-1 flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => send(s)} className="border border-line px-2 py-1 text-xs hover:bg-tint">
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={end} />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(q);
            }}
            className="flex border-t border-line"
          >
            <label htmlFor="ask" className="sr-only">Your question</label>
            <input id="ask" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a question…" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted" />
            <button type="submit" className="px-4 text-sm font-medium text-accent">Send</button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen((o) => !o)} className="fixed bottom-6 right-4 z-50 flex h-12 items-center gap-2 rounded-full bg-btn px-5 text-sm font-medium text-on-btn shadow-lg hover:opacity-90">
        <Chat />
        Ask about Faiq
      </button>
    </>
  );
}
