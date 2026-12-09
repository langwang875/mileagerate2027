import type { Metadata } from "next";
import Link from "next/link";
import StatusCard from "@/components/StatusCard";
import { CurrentRatesTable, HistoryTable } from "@/components/RatesTables";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import RateAlert from "@/components/RateAlert";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, deduction, isPublished2027, prior, rates, usd } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: isPublished2027
    ? `IRS Mileage Rate 2027: ${current.business}¢ per Business Mile`
    : "IRS Mileage Rate 2027: Not Published Yet (Current Rate 76¢/Mile)",
  description:
    "The IRS has not published a 2027 standard mileage rate yet. The rate in effect is 76¢ per business mile through December 31, 2026. Verified tables, history since 2011, and free calculators.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "IRS Mileage Rate 2027 — status, current rate, and free calculators",
    description:
      "2027 status, the 76¢ business rate in effect today, a full history back to 2011, and calculators that run in your browser.",
    url: "/",
  },
};

const faqs: FaqItem[] = [
  {
    q: "What is the 2027 IRS standard mileage rate?",
    a: isPublished2027
      ? `The IRS has published the 2027 business rate at ${current.business} cents per mile.`
      : `As of ${rates.year2027.asOfHuman} the IRS has not published a 2027 standard mileage rate. The IRS normally announces the next year's rate in December, so the announcement is expected ${rates.year2027.expectedWindow}. Until it lands, the rate to use is ${current.business}¢ per business mile (${current.periodLabel}).`,
  },
  {
    q: "Which rate do I use for miles driven in 2026?",
    a: `2026 has two business rates: ${prior.business}¢ per mile for January 1 – June 30, 2026, and ${current.business}¢ per mile for July 1 – December 31, 2026. If you recorded miles all year you need to split the year at June 30 and apply each rate separately.`,
  },
  {
    q: "How much more is the 2026 rate than 2025?",
    a: `The 2025 business rate was ${rates.history.find((h) => h.period === "2025")?.business}¢ per mile. The second-half 2026 rate is ${current.business}¢, which is ${current.business - 70}¢ more per mile. On 20,000 business miles that is ${usd(deduction(20000, current.business - 70))} more deduction than the 2025 rate would have produced.`,
  },
  {
    q: "What does the mileage rate include?",
    a: "The business rate covers the fixed and variable costs of operating a car for business — fuel, insurance, repairs, maintenance, tires, depreciation or lease payments, and registration. You do not add fuel receipts on top of it. You also cannot mix methods: if you use the standard mileage rate in the first year you place the car in service, you can generally switch between methods later, but not the other way around.",
  },
  {
    q: "Is the charitable mileage rate the same as the business rate?",
    a: `No. The charitable rate is ${current.charity}¢ per mile and is fixed by statute, so it does not move with the business rate. Medical and military moving mileage currently pay ${current.medical}¢ and ${current.moving}¢ per mile.`,
  },
  {
    q: "Do I need a mileage log to claim the deduction?",
    a: "Yes. Publication 463 expects a record of the date, miles driven, and the business purpose of each trip, made at or near the time of the trip. A calendar, an app or a notebook all work; a remembered total usually does not survive an audit. Our free log exports to CSV and stays in your browser.",
  },
];

export default function HomePage() {
  const h1 = isPublished2027
    ? `IRS Mileage Rate 2027: ${current.business}¢ Per Business Mile`
    : `IRS Mileage Rate 2027: Not Published Yet — Use ${current.business}¢/Mile Today`;

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: h1,
          description: metadata.description,
          url: SITE.url + "/",
          datePublished: "2026-11-15",
          dateModified: rates.meta.lastVerified,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
          about: { "@type": "Thing", name: "IRS standard mileage rate" },
        }}
      />

      <div className="wrap">
        <div className="pt-8 sm:pt-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">
            Verified against IRS.gov · {rates.meta.lastVerifiedHuman}
          </p>
          <h1 className="mt-2 text-3xl font-black leading-tight text-ink sm:text-4xl lg:text-5xl">{h1}</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            {isPublished2027
              ? `The 2027 business rate is ${current.business}¢ per mile. Here is the official table, a calculator, and a log that keeps your records in order.`
              : `${current.business}¢ per mile is the business rate in effect for July 1 – December 31, 2026. The 2027 figure is expected ${rates.year2027.expectedWindow}; this page changes the same day it is announced.`}
          </p>
        </div>

        <div className="mt-6">
          <StatusCard />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <section aria-labelledby="current-rates" className="card p-5 sm:p-6">
            <h2 id="current-rates" className="text-xl font-bold">
              Standard mileage rates in effect
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {current.periodLabel} · announcement {current.announcementId}
            </p>
            <div className="mt-4">
              <CurrentRatesTable />
            </div>
            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200">
              <strong>2026 is a split year.</strong> Miles driven January 1 – June 30, 2026 use {prior.business}¢, not{" "}
              {current.business}¢. Report each half-year separately.
            </p>
          </section>

          <div className="space-y-6">
            <section aria-labelledby="tools" className="card p-5 sm:p-6">
              <h2 id="tools" className="text-xl font-bold">
                Do the math
              </h2>
              <p className="mt-1 text-sm text-slate-600">Free, no sign-up, nothing leaves your browser.</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link href="/mileage-deduction-calculator/" className="group flex items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-300 hover:bg-brand-50/50">
                    <span aria-hidden className="mt-0.5 text-brand-600">→</span>
                    <span>
                      <span className="font-semibold text-ink group-hover:text-brand-800">Deduction calculator</span>
                      <span className="block text-sm text-slate-600">Miles → deduction and estimated tax saved.</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/mileage-log/" className="group flex items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-300 hover:bg-brand-50/50">
                    <span aria-hidden className="mt-0.5 text-brand-600">→</span>
                    <span>
                      <span className="font-semibold text-ink group-hover:text-brand-800">Free mileage log</span>
                      <span className="block text-sm text-slate-600">Log trips, export CSV or PDF, no account.</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/mileage-reimbursement-calculator/" className="group flex items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-300 hover:bg-brand-50/50">
                    <span aria-hidden className="mt-0.5 text-brand-600">→</span>
                    <span>
                      <span className="font-semibold text-ink group-hover:text-brand-800">Reimbursement calculator</span>
                      <span className="block text-sm text-slate-600">What an employer owes per trip or per month.</span>
                    </span>
                  </Link>
                </li>
              </ul>
            </section>
            <AdSlot slot="home-sidebar" />
          </div>
        </div>

        <section aria-labelledby="history" className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="history" className="text-2xl font-bold sm:text-3xl">
                How the rate has moved
              </h2>
              <p className="mt-1 text-slate-600">
                Every official business rate since 2011, with the IRS notice that set it.
              </p>
            </div>
            <Link href="/mileage-rate-history/" className="text-sm font-semibold text-brand-700 underline">
              Full history &amp; chart →
            </Link>
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
            <HistoryTable limit={8} />
          </div>
        </section>

        <section aria-labelledby="which-rate" className="prose-body mt-12 max-w-prose65">
          <h2 id="which-rate">Which rate applies to your miles?</h2>
          <p>
            Five different mileages exist in the tax code, and picking the wrong one is the most common
            mileage mistake we see. The rate depends on <em>why</em> you drove, not on what you drive.
          </p>
          <ul>
            <li>
              <strong>Business ({current.business}¢):</strong> self-employed drivers, rideshare and delivery,
              freelancers visiting clients, rental property owners travelling to their property, and employees
              who are not reimbursed for job-related driving.
            </li>
            <li>
              <strong>Medical ({current.medical}¢):</strong> driving to medical care for you or a dependent, and
              only the part of medical expenses above 7.5% of AGI counts on Schedule A.
            </li>
            <li>
              <strong>Moving ({current.moving}¢):</strong> members of the armed forces moving on active-duty
              orders. For everyone else the moving deduction is suspended through 2025 and remains unavailable for
              most filers under current law.
            </li>
            <li>
              <strong>Charity ({current.charity}¢):</strong> driving for a qualified charity, claimed as an itemized
              deduction and capped by that statutory rate.
            </li>
          </ul>
          <p>
            If you are an employee with unreimbursed business mileage, the Tax Cuts and Jobs Act suspended that
            deduction for federal purposes through 2025 and most states followed — check your state return before
            counting it.
          </p>

          <h2>How the deduction is calculated</h2>
          <p>
            The arithmetic is deliberately boring: business miles × cents per mile ÷ 100. 18,400 business miles at{" "}
            {current.business}¢ is <strong>{usd(deduction(18400, current.business))}</strong>. That figure goes on
            Schedule C line 9 (car and truck expenses) for a sole proprietor, or stays inside the vehicle expense
            line on a partnership or S-corp return.
          </p>
          <p>
            What people forget is the second half: a deduction lowers taxable income, so the money you actually keep
            is the deduction multiplied by your marginal rate. At a 22% bracket that same{" "}
            {usd(deduction(18400, current.business))} is worth about{" "}
            {usd(deduction(18400, current.business) * 0.22)} in federal income tax — real money, but not the full
            deduction. Self-employment tax adds roughly 15.3% on top for a sole proprietor.
          </p>
          <p>
            <Link href="/mileage-deduction-calculator/">Run your own numbers in the calculator →</Link>
          </p>
        </section>

        <div className="mt-10">
          <AdSlot slot="home-inline" />
        </div>

        <RateAlert />

        <Faq items={faqs} />

        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
