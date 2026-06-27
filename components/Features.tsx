"use client";

import { useEffect, useState } from "react";

const FEATURES = [
  {
    title: "AI Automation",
    desc: "Automate workflows with intelligent agents.",
  },
  {
    title: "Realtime Sync",
    desc: "Instant data synchronization across systems.",
  },
  {
    title: "Analytics Engine",
    desc: "Predictive insights with AI-driven models.",
  },
  {
    title: "Security Layer",
    desc: "Enterprise-grade encryption and protection.",
  },
];

export default function Features() {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Responsive detection (safe + lightweight)
  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      console.warn("[Features] matchMedia is not supported in this environment");
      return;
    }

    const mq = window.matchMedia("(max-width: 768px)");

    const handler = () => setIsMobile(mq.matches);

    handler();
    mq.addEventListener("change", handler);

    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section id="features" className="w-full py-20 px-6 bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-up">
        <h2 className="text-3xl md:text-4xl font-semibold">
          Powerful Features
        </h2>
        <p className="text-[var(--muted)] mt-3">
          Modular AI system designed for scale and performance.
        </p>
      </div>

      {/* DESKTOP BENTO GRID */}
      {!isMobile && (
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              onMouseEnter={() => setActive(i)}
              className={`p-6 rounded-[1.4rem] border cursor-pointer transition-all duration-200 ease-out shadow-sm
                ${
                  active === i
                    ? "border-[var(--accent)] bg-[var(--surface-strong)] shadow-[0_12px_30px_rgba(255,201,1,0.14)]"
                    : "border-[var(--surface-border)] bg-[var(--surface)] hover:border-[var(--accent-strong)] hover:shadow-lg"
                }
              `}
            >
              <h3 className="text-lg font-medium">{f.title}</h3>
              <p className="text-[var(--muted)] mt-2 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* MOBILE ACCORDION */}
      {isMobile && (
        <div className="max-w-2xl mx-auto space-y-3">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="border border-[var(--surface-border)] rounded-[1.4rem] overflow-hidden bg-[var(--surface)] shadow-sm"
            >
              <button
                onClick={() => setActive(i)}
                className="w-full text-left p-4 flex justify-between items-center"
              >
                <span>{f.title}</span>
                <span className="text-[var(--muted)]">
                  {active === i ? "−" : "+"}
                </span>
              </button>

              {active === i && (
                <div className="px-4 pb-4 text-sm text-[var(--muted)]">
                  {f.desc}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}