"use client";

export default function Hero() {
  return (
    <section id="hero" className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
      
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="animate-float absolute top-[-20%] left-1/2 -translate-x-1/2 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(255,201,1,0.38),rgba(255,153,50,0.08)_45%,transparent_72%)] blur-[120px]" />
        <div className="animate-float absolute bottom-[-18%] right-[-12%] w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(17,76,90,0.55),rgba(23,43,54,0.06)_45%,transparent_72%)] blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-6 animate-fade-up">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] text-sm text-[var(--muted)] mb-6 shadow-sm">
          ⚡ AI Infrastructure for Modern Teams
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-semibold leading-tight animate-fade-up-delay-1">
          Build, Deploy & Scale
          <br />
          <span className="text-[var(--accent)]">Autonomous AI Systems</span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-[var(--muted)] text-lg max-w-2xl mx-auto animate-fade-up-delay-2">
          A next-generation platform for orchestrating intelligent workflows,
          dynamic pricing systems, and modular AI infrastructure at scale.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          
          <button className="px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--ocean)] font-semibold transition hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(255,201,1,0.28)]">
            Get Started
          </button>

          <button className="px-6 py-3 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--foreground)] transition hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] hover:shadow-lg">
            View Demo
          </button>

        </div>

        {/* Mini stats row */}
        <div className="mt-12 grid grid-cols-3 gap-6 text-center text-sm text-[var(--muted)]">
          <div>
            <p className="text-[var(--foreground)] text-xl font-semibold">99.9%</p>
            <p>Uptime</p>
          </div>
          <div>
            <p className="text-[var(--foreground)] text-xl font-semibold">3x</p>
            <p>Faster Workflows</p>
          </div>
          <div>
            <p className="text-[var(--foreground)] text-xl font-semibold">∞</p>
            <p>Scalability</p>
          </div>
        </div>

      </div>
    </section>
  );
}