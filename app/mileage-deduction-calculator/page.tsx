import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import DeductionCalculator from "@/components/DeductionCalculator";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, prior, rates, usd, deduction } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Mileage Deduction Calculator (${current.business}¢ per Mile, 2026)`,
  description:
    "Enter your business miles and get the deduction and the tax it saves, using the official IRS rate in effect (76¢/mile July–December 2026, 72.5¢ January–June 2026). Works offline.",
  alternates: { canonical: "/mileage-deduction-calculator/" },
  openGraph: {
    title: "Mileage deduction calculator — IRS rates, 2026",
    description: "Business miles in, deduction and tax savings out. No sign-up.",
    url: "/mileage-deduction-calculator/",
    images: [{ url: "/og/calculator.png", width: 1200, height: 630, alt: "Mileage deduction calculator" }],
  },
};

const faqs: FaqItem[] = [
  {
    q: "Is this calculator accurate for 2026 taxes?",
    a: `It uses the official rates: ${prior.business}¢ per mile for January 1 – June 30, 2026 and ${current.business}¢ for July 1 – December 31, 2026. Because 2026 is split, use the selector to run each half of the year separately and add the two results.`,
  },
  {
    q: "Should I use business miles or total miles?",
    a: "Business miles only. Commuting from home to a regular workplace is not deductible, and personal driving never is. If you use the odometer method, apply your business-use percentage to the miles driven for the year.",
  },
  {
    q: "Why is the tax saving smaller than the deduction?",
    a: "A deduction reduces taxable income rather than tax directly. At a 22% marginal rate, $1,000 of deduction removes $220 of federal income tax. Self-employed filers also save self-employment tax on the same amount, which this estimate leaves out on purpose.",
  },
  {
    q: "Which mileage rate do I use for the 2027 tax year?",
    a: `2027 miles will be deducted at whatever rate the IRS publishes, expected ${rates.year2027.expectedWindow}. Until then, the only defensible planning number is the current ${current.business}¢.`,
  },
];

export default function CalculatorPage() {
  const steps = [
    { name: "Add up your business miles", text: "Use your log, an app export, or read the difference between your start-of-year and end-of-year odometer readings multiplied by your business-use percentage." },
    { name: "Pick the right rate for the period", text: `Miles before July 1, 2026 are worth ${prior.business}¢; miles from July 1 to December 31, 2026 are worth ${current.business}¢.` },
    { name: "Multiply miles by the rate", text: "miles × cents ÷ 100 gives the deduction in dollars." },
    { name: "Apply your marginal tax rate", text: "Multiply the deduction by your bracket (10%, 12%, 22%, 24%, 32%, 35% or 37%) to estimate the tax it saves." },
  ];

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Mileage deduction calculator", href: "/mileage-deduction-calculator/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to calculate your mileage deduction",
          description: "Four steps from business miles to a dollar deduction at the official IRS standard mileage rate.",
          totalTime: "PT2M",
          tool: [{ "@type": "HowToTool", name: "Mileage log or odometer readings" }],
          step: steps.map((s) => ({ "@type": "HowToStep", name: s.name, text: s.text })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Mileage Deduction Calculator",
          url: `${SITE.url}/mileage-deduction-calculator/`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "Mileage deduction calculator", href: "/mileage-deduction-calculator/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Free tool · no sign-up</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Mileage Deduction Calculator
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            Uses the IRS rate in effect — <strong>{current.business}¢ per business mile</strong> — and the split 2026
            rate when you need it. Everything runs in your browser; nothing is sent anywhere.
          </p>
        </header>

        <div className="mt-6">
          <DeductionCalculator />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Fact label="Rate in effect" value={`${current.business}¢`} sub={current.periodLabel} />
          <Fact label="Before July 1, 2026" value={`${prior.business}¢`} sub={prior.periodLabel} />
          <Fact label="Per additional cent" value={usd(deduction(10000, 1))} sub="on 10,000 miles" />
        </div>

        <AdSlot slot="calculator-mid" className="mt-10" />

        <div className="prose-body mt-10 max-w-prose65">
          <h2>How to use it</h2>
          <ol>
            {steps.map((s) => (
              <li key={s.name}>
                <strong>{s.name}.</strong> {s.text}
              </li>
            ))}
          </ol>

          <h2>A worked example</h2>
          <p>
            Dana drives for a delivery app in Ohio. Her log shows 9,600 business miles from January through June 2026
            and 11,800 from July through December — 21,400 for the year.
          </p>
          <ul>
            <li>
              First half: 9,600 × {prior.business}¢ = <strong>{usd(deduction(9600, prior.business))}</strong>
            </li>
            <li>
              Second half: 11,800 × {current.business}¢ = <strong>{usd(deduction(11800, current.business))}</strong>
            </li>
            <li>
              Total Schedule C line 9 deduction: <strong>{usd(deduction(9600, prior.business) + deduction(11800, current.business))}</strong>
            </li>
            <li>
              In the 12% bracket that saves roughly{" "}
              {usd((deduction(9600, prior.business) + deduction(11800, current.business)) * 0.12)} of federal income
              tax, plus self-employment tax.
            </li>
          </ul>
          <p>
            Notice what the split does: applying {current.business}¢ to all 21,400 miles would have overstated her
            deduction by{" "}
            {usd(deduction(21400, current.business) - (deduction(9600, prior.business) + deduction(11800, current.business)))}.
            That is the size of the mistake a single-rate calculator makes for 2026.
          </p>

          <h2>Mistakes this calculator will not make for you</h2>
          <ul>
            <li>
              <strong>Counting commuting.</strong> Your regular commute is personal. Trips to a temporary work
              location or between two work sites can count; the daily drive to the same office cannot.
            </li>
            <li>
              <strong>Double-dipping.</strong> If you take the standard mileage rate you cannot also deduct fuel,
              insurance, repairs or depreciation for those same miles.
            </li>
            <li>
              <strong>Using a rate from the wrong year.</strong> Rates apply by date of travel, not by filing date.
            </li>
            <li>
              <strong>Forgetting the second vehicle.</strong> Run the calculator once per vehicle — the method choice
              is tracked per vehicle.
            </li>
          </ul>
          <p>
            Keep the records that support the number: <Link href="/mileage-log/">the free mileage log</Link> produces
            a CSV with date, route, purpose, miles and amount, which is exactly what Publication 463 asks for.
          </p>
        </div>

        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}

function Fact({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
      <p className="text-xs text-slate-500">{sub}</p>
    </div>
  );
}
