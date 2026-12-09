import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import { HistoryTable } from "@/components/RatesTables";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, rates } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "IRS Mileage Rate History 2011–2026 (Full Official Table)",
  description:
    "Every IRS standard mileage rate since 2011 in one table — business, charitable, medical and moving — with the IRS notice that set each one. 2026 has two rates.",
  alternates: { canonical: "/mileage-rate-history/" },
  openGraph: {
    title: "IRS mileage rate history, 2011–2026",
    description: "The full official table with notice numbers, plus what changed and why.",
    url: "/mileage-rate-history/",
    images: [{ url: "/og/history.png", width: 1200, height: 630, alt: "IRS mileage rate history chart" }],
  },
};

const faqs: FaqItem[] = [
  {
    q: "What was the highest IRS mileage rate ever?",
    a: `In the period covered here, ${current.business}¢ per mile for July 1 – December 31, 2026 is the high. Before 2026 the peak was 72.5¢ in the first half of 2026, following 70¢ in 2025 and 67¢ in 2024. Older highs came in 2011–2012 when fuel prices spiked.`,
  },
  {
    q: "Why does 2026 appear twice in the table?",
    a: "Because the IRS raised the rate mid-year, for the first time since 2022. January 1 – June 30, 2026 used 72.5¢ and July 1 – December 31, 2026 uses 76¢. Both halves must be applied by date of travel.",
  },
  {
    q: "Has the charitable rate ever changed?",
    a: "No — 14¢ per mile has applied throughout the period shown. Congress sets that rate by statute and it is not indexed for inflation, which is why it has not moved since 1998.",
  },
  {
    q: "Where do these numbers come from?",
    a: `Every row was transcribed from the IRS standard mileage rates table, which cites the news release that set it. Our copy was last checked on ${rates.meta.lastVerifiedHuman}. If you spot a transcription error, tell us and it gets fixed the same day.`,
  },
];

export default function HistoryPage() {
  const max = Math.max(...rates.history.map((r) => r.business));

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Mileage rate history", href: "/mileage-rate-history/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "IRS Mileage Rate History 2011–2026",
          description: metadata.description,
          url: `${SITE.url}/mileage-rate-history/`,
          datePublished: "2026-11-20",
          dateModified: rates.meta.lastVerified,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "Mileage rate history", href: "/mileage-rate-history/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">2011 – 2026 · verified</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            IRS Mileage Rate History
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            Sixteen years of business, charitable, medical and moving rates, each with the IRS notice that set it.
            The rate in effect today is <strong>{current.business}¢ per business mile</strong>.
          </p>
        </header>

        <section aria-labelledby="chart" className="card mt-8 p-5 sm:p-6">
          <h2 id="chart" className="text-xl font-bold">
            Business rate, 2011 to today
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Cents per mile. Split years appear as separate bars because the rate changed mid-year.
          </p>
          <div className="mt-5 space-y-1.5">
            {rates.history.map((row) => (
              <div key={row.period} className="flex items-center gap-3">
                <span className="w-44 shrink-0 text-right text-[11px] leading-tight text-slate-600 sm:text-xs">
                  {row.period}
                </span>
                <div className="h-4 flex-1 overflow-hidden rounded bg-slate-100">
                  <div
                    className={`h-full rounded ${row.period === current.periodLabel.replace(", 2026", "") ? "bg-brand-600" : "bg-brand-300"}`}
                    style={{ width: `${(row.business / max) * 100}%` }}
                  />
                </div>
                <span className="w-10 shrink-0 text-xs font-semibold text-ink">{row.business}¢</span>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="table" className="mt-10">
          <h2 id="table" className="text-2xl font-bold sm:text-3xl">
            The full table
          </h2>
          <p className="mt-1 text-slate-600">Newest first. Medical and military moving share one rate.</p>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
            <HistoryTable />
          </div>
        </section>

        <AdSlot slot="history-mid" className="mt-10" />

        <div className="prose-body mt-10 max-w-prose65">
          <h2>What the history tells you</h2>
          <p>
            The business rate tracks the cost of driving, not inflation generally. It climbed through 2011–2012 as
            fuel spiked, drifted sideways to lower through the 2010s as cars got more efficient, then fell in 2016 to
            54¢, its lowest point in the table. The sharp climb since 2021 — 56¢ to {current.business}¢ — reflects
            fuel, insurance and, above all, the cost of replacing a vehicle. Used-car prices are the quiet driver of
            this deduction.
          </p>
          <p>
            Two structural lessons hide in the table. First, the IRS is willing to move mid-year, which it did in 2011,
            2022 and again in 2026 — so a single annual number is not safe. Second, the charitable rate has not moved
            in decades, which is why fundraising guides still quote 14¢.
          </p>

          <h2>How to use historical rates</h2>
          <p>
            Old rates matter in three situations: an amended return for a prior year, a multi-year audit, and a
            settlement or reimbursement covering back periods. In each case the rate follows the date of travel, not
            the date of payment. If a trip crossed a rate change you must split it at the period boundary — the same
            rule that applies to the 2026 mid-year increase.
          </p>
          <p>
            For current-year math, use the <Link href="/mileage-deduction-calculator/">deduction calculator</Link>;
            for record keeping, the <Link href="/mileage-log/">free mileage log</Link> writes the rate it applied into
            the exported CSV, so a 2026 export still shows 2026 rates after the 2027 rate is published.
          </p>
        </div>

        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
