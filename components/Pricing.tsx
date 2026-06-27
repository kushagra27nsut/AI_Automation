"use client";

import { useMemo, useState } from "react";

const pricingMatrix = {
  basic: { base: 10 },
  pro: { base: 25 },
  enterprise: { base: 50 },
};

const currencyRates = {
  INR: 83,
  USD: 1,
  EUR: 0.92,
};

const currencies = ["INR", "USD", "EUR"] as const;
const billingModes = ["monthly", "annual"] as const;

type Currency = (typeof currencies)[number];
type Billing = (typeof billingModes)[number];

type PlanKey = keyof typeof pricingMatrix;

function isPlanKey(key: string): key is PlanKey {
  return key in pricingMatrix;
}

function calculatePrice(
  plan: PlanKey,
  currency: Currency,
  billing: Billing
): number {
  const planData = pricingMatrix[plan];
  if (!planData) {
    throw new Error(`[Pricing] Unknown plan: "${plan}"`);
  }

  const rate = currencyRates[currency];
  if (rate === undefined) {
    throw new Error(`[Pricing] Unknown currency: "${currency}"`);
  }

  let price = planData.base * rate;

  if (billing === "annual") {
    price = price * 12 * 0.8; // 20% discount
  }

  return Math.round(price);
}

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [billing, setBilling] = useState<Billing>("monthly");

  const plans = useMemo(
    () => [
      { key: "basic", name: "Basic", features: ["Core AI Tools", "Email Support"] },
      { key: "pro", name: "Pro", features: ["Advanced AI", "Priority Support", "Analytics"] },
      { key: "enterprise", name: "Enterprise", features: ["Full Stack AI", "Dedicated Infra", "SLA Guarantee"] },
    ],
    []
  );

  return (
    <section id="pricing" className="w-full py-20 px-6 bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-up">
        <h2 className="text-4xl font-semibold">Flexible Pricing for Every Scale</h2>
        <p className="text-[var(--muted)] mt-3">
          Dynamically priced AI infrastructure across regions and billing cycles.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
        {/* Currency Switcher */}
        <div className="flex gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] p-1 shadow-sm">
          {currencies.map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 ${
                currency === c
                  ? "bg-[var(--accent)] text-[var(--ocean)] shadow-[0_10px_24px_rgba(255,201,1,0.24)]"
                  : "text-[var(--muted)] hover:bg-[var(--surface-strong)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Billing Toggle */}
        <div className="flex gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] p-1 shadow-sm">
          {billingModes.map((b) => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 ${
                billing === b
                  ? "bg-[var(--accent-strong)] text-white shadow-[0_10px_24px_rgba(255,153,50,0.22)]"
                  : "text-[var(--muted)] hover:bg-[var(--surface-strong)]"
              }`}
            >
              {b === "monthly" ? "Monthly" : "Annual (-20%)"}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.key}
            className="border border-[var(--surface-border)] rounded-[1.6rem] p-6 bg-[var(--surface)] hover:bg-[var(--surface-strong)] transition animate-fade-up shadow-sm hover:-translate-y-1 hover:shadow-xl"
          >
            <h3 className="text-xl font-semibold">{plan.name}</h3>

            <div className="mt-4 text-3xl font-bold">
              {currency === "INR" && "₹"}
              {currency === "USD" && "$"}
              {currency === "EUR" && "€"}
              {isPlanKey(plan.key)
              ? calculatePrice(plan.key, currency, billing)
              : "--"}
            </div>

            <p className="text-[var(--muted)] text-sm mt-1">
              per {billing === "monthly" ? "month" : "year (billed annually)"}
            </p>

            <ul className="mt-6 space-y-2 text-[var(--muted)] text-sm">
              {plan.features.map((f, i) => (
                <li key={i}>• {f}</li>
              ))}
            </ul>

            <button className="mt-6 w-full py-2 rounded-full bg-[var(--accent)] text-[var(--ocean)] font-semibold transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(255,201,1,0.24)]">
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}