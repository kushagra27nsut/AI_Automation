export default function Trusted() {
  return (
    <section aria-labelledby="trusted-heading" className="px-6 py-16">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-[var(--surface-border)] bg-[var(--surface)] p-6 md:p-8 shadow-[0_18px_60px_rgba(0,0,0,0.08)] backdrop-blur-xl animate-fade-up">
        <div className="mb-6 text-center">
          <h2 id="trusted-heading" className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
            Trusted Companies
          </h2>
          <p className="mt-3 text-2xl font-semibold text-[var(--foreground)] md:text-3xl">
            Brands and teams building with the same ambition.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "Arctic Labs", tone: "bg-[#F1F6F4] text-[#172B36]", logo: "A" },
            { name: "Nocturnal Studio", tone: "bg-[#114C5A] text-[#F1F6F4]", logo: "N" },
            { name: "Forsythia Works", tone: "bg-[#FFC801] text-[#172B36]", logo: "F" },
            { name: "Oceanic Noir", tone: "bg-[#172B36] text-[#FFC801]", logo: "O" },
          ].map((company) => (
            <li key={company.name} className="rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-strong)] p-4 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold ${company.tone}`}>
                  {company.logo}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">{company.name}</p>
                  <p className="text-xs text-[var(--muted)]">Trusted partner</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}