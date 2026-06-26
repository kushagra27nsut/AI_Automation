"use client";

import { useState } from "react";

const quickReplies = [
  "Show me the pricing summary.",
  "Where are the features sections?",
  "How do I switch dark mode?",
];

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    "Hi, I am your AI assistant. Ask about pricing, features, or theme controls.",
  ]);

  const pushReply = (text: string) => {
    setMessages((current) => [
      ...current,
      `User: ${text}`,
      "Assistant: I can help with the layout, theme toggle, and pricing section in this project.",
    ]);
    setOpen(true);
  };

  return (
    <aside className="fixed bottom-6 right-6 z-50" aria-label="AI assistant">
      {open && (
        <section className="mb-3 w-[340px] overflow-hidden rounded-[1.75rem] border border-[var(--surface-border)] bg-[var(--surface-strong)] shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl animate-fade-up" aria-labelledby="assistant-title">
          <header className="flex items-center justify-between border-b border-[var(--surface-border)] bg-gradient-to-r from-[rgba(255,201,1,0.14)] via-transparent to-[rgba(17,76,90,0.12)] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent)] text-sm font-semibold text-[var(--ocean)] shadow-[0_12px_24px_rgba(255,201,1,0.3)]" aria-hidden="true">
                AI
              </div>
              <div>
                <h2 id="assistant-title" className="text-sm font-semibold text-[var(--foreground)]">AI Assistant</h2>
                <p className="text-xs text-[var(--muted)]">Project helper</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)] transition hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] hover:text-[var(--foreground)]"
            >
              Close
            </button>
          </header>

          <div className="max-h-64 space-y-3 overflow-auto p-4 text-sm text-[var(--foreground)]" role="log" aria-live="polite">
            {messages.map((message, index) => (
              <article
                key={index}
                className={
                  index % 2 === 0
                    ? "rounded-2xl rounded-bl-md border border-[var(--surface-border)] bg-[var(--surface)] px-3 py-2"
                    : "ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[var(--foreground)] px-3 py-2 text-[var(--background)]"
                }
              >
                {message}
              </article>
            ))}
          </div>

          <footer className="border-t border-[var(--surface-border)] bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.04))] p-3">
            <div className="mb-2 flex items-center gap-2 px-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_rgba(255,201,1,0.75)]" />
              Quick actions
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Assistant quick actions">
              {quickReplies.map((reply) => (
                <li key={reply}>
                  <button
                    type="button"
                    onClick={() => pushReply(reply)}
                    className="rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] hover:shadow-lg"
                  >
                    {reply}
                  </button>
                </li>
              ))}
            </ul>
          </footer>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="group relative animate-float rounded-full border border-[var(--surface-border)] bg-gradient-to-r from-[var(--accent)] via-[var(--accent-strong)] to-[var(--ocean)] px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(17,76,90,0.28)] transition hover:-translate-y-0.5 hover:scale-[1.03]"
        aria-label="Toggle AI assistant"
      >
        <span className="absolute inset-0 rounded-full bg-white/10 opacity-0 blur-md transition group-hover:opacity-100" />
        <span className="relative flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-semibold shadow-inner backdrop-blur">
            AI
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span>{open ? "Hide Assistant" : "AI Assistant"}</span>
            <span className="text-[10px] font-normal text-white/80">
              {open ? "Tap to collapse" : "Ask me anything"}
            </span>
          </span>
          <span className="ml-1 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
        </span>
      </button>
    </aside>
  );
}