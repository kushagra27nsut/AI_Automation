"use client";

import { useMemo, useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeader from "@/components/ui/SectionHeader";
import ToggleGroup from "@/components/ui/ToggleGroup";
import Button from "@/components/ui/Button";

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

const currencySymbols: Record<Currency, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
};

function calculatePrice(
  plan: keyof typeof pricingMatrix,
  currency: Currency,
  billing: Billing
) {
  const base = pricingMatrix[plan].base;
  const rate = currencyRates[currency];

  let price = base * rate;

  if (billing === "annual") {
    price = price * 12 * 0.8;
  }

  return Math.round(price);
}

const billingLabels: Record<Billing, string> = {
  monthly: "Monthly",
  annual: "Annual (-20%)",
};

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
    <SectionWrapper id="pricing">
      <SectionHeader
        title="Flexible Pricing for Every Scale"
        subtitle="Dynamically priced AI infrastructure across regions and billing cycles."
        maxWidth="max-w-3xl"
      />

      {/* Controls */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
        <ToggleGroup
          options={currencies}
          value={currency}
          onChange={setCurrency}
        />

        <ToggleGroup
          options={billingModes}
          value={billing}
          onChange={setBilling}
          labelFn={(b) => billingLabels[b]}
          activeClass="bg-[var(--accent-strong)] text-white shadow-[0_10px_24px_rgba(255,153,50,0.22)]"
        />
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
              {currencySymbols[currency]}
              {calculatePrice(plan.key as keyof typeof pricingMatrix, currency, billing)}
            </div>

            <p className="text-[var(--muted)] text-sm mt-1">
              per {billing === "monthly" ? "month" : "year (billed annually)"}
            </p>

            <ul className="mt-6 space-y-2 text-[var(--muted)] text-sm">
              {plan.features.map((f, i) => (
                <li key={i}>• {f}</li>
              ))}
            </ul>

            <Button variant="primary" className="mt-6 w-full">
              Get Started
            </Button>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
