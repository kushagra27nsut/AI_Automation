export default function TrustedCompanies() {
  const companies = [
    "OpenAI",
    "Google",
    "Microsoft",
    "Stripe",
    "AWS",
    "Meta",
  ];

  return (
    <section className="py-10 px-6 text-center border-y border-gray-900">
      
      <p className="text-gray-500 text-sm mb-6">
        Trusted by teams building modern AI systems
      </p>

      <div className="flex flex-wrap justify-center gap-6 opacity-70">
        {companies.map((c, i) => (
          <div
            key={i}
            className="px-4 py-2 border border-gray-800 rounded-lg text-sm hover:border-white transition duration-150"
          >
            {c}
          </div>
        ))}
      </div>
    </section>
  );
}