import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, deduction, prior, rates, usd } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Schedule C Mileage Deduction: Line 9, Rates and Rules",
  description:
    "Where mileage goes on Schedule C, how line 9 works for sole proprietors, what the standard rate covers, and the records that hold up if the return is questioned.",
  alternates: { canonical: "/schedule-c-mileage-deduction/" },
  openGraph: { title: "Schedule C mileage deduction", description: "Line 9 explained, with the numbers and the paper trail.", url: "/schedule-c-mileage-deduction/" },
};

const faqs: FaqItem[] = [
  {
    q: "Which line of Schedule C does mileage go on?",
    a: "Line 9, car and truck expenses. You enter the total dollar deduction, not the miles. The mileage figure and your business-use percentage go on the attached statement or on Form 4562 if you are claiming depreciation, so the arithmetic behind line 9 is visible.",
  },
  {
    q: "Do I need Form 4562 for the standard mileage rate?",
    a: "Not for the rate alone. You need Form 4562 if you are claiming depreciation or section 179 on vehicles used in the business — which includes the depreciation component embedded in the standard mileage rate when you use it for a vehicle you own. Most rideshare and delivery filers with a single car will still benefit from a preparer's help here.",
  },
  {
    q: "Can I deduct mileage if I am an employee?",
    a: "For federal purposes, unreimbursed employee business expenses have been suspended since 2018 and are not currently deducted on Schedule A. Mileage on Schedule C is for self-employment — your own business, gig work, rental property management, or contract work.",
  },
  {
    q: "What if two businesses use the same car?",
    a: "Split the miles by business and keep a Schedule C for each. The total business-use percentage across both is what you report, and the vehicle's total miles must reconcile to the odometer.",
  },
];

export default function ScheduleCPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Schedule C mileage deduction", href: "/schedule-c-mileage-deduction/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Schedule C Mileage Deduction",
          description: metadata.description,
          url: `${SITE.url}/schedule-c-mileage-deduction/`,
          datePublished: "2026-11-26",
          dateModified: rates.meta.lastVerified,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "Schedule C mileage deduction", href: "/schedule-c-mileage-deduction/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Sole proprietors · Form 1040</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Schedule C Mileage Deduction
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            Mileage is the largest expense line most self-employed filers ever claim, and it lands on one line:{" "}
            <strong>line 9, car and truck expenses</strong>. Here is how the number gets there.
          </p>
        </header>

        <div className="prose-body mt-8 max-w-prose65">
          <h2>Where the number comes from</h2>
          <p>
            Three inputs, in order: business miles, the rate for the period, and the resulting dollars.
          </p>
          <ol>
            <li>
              <strong>Business miles</strong> from your log. Total miles for the year minus personal miles, or business
              miles ÷ total miles for the percentage.
            </li>
            <li>
              <strong>The rate</strong>: {prior.business}¢ for January 1 – June 30, 2026, {current.business}¢ for July 1
              – December 31, 2026. Two rates in one year means two sums.
            </li>
            <li>
              <strong>The dollars</strong>: miles × rate ÷ 100. That is the figure for line 9.
            </li>
          </ol>
          <p>
            Example: 12,400 business miles all in the second half of 2026 → 12,400 × {current.business} ÷ 100 ={" "}
            <strong>{usd(deduction(12400, current.business))}</strong>. Gross receipts on line 1, this on line 9, and
            the difference flows to line 31 as net profit — which is also what self-employment tax is computed on.
          </p>

          <h2>What line 9 does and does not include</h2>
          <p>
            Under the standard mileage rate, line 9 includes fuel, insurance, repairs, maintenance, tires, registration,
            depreciation and lease costs — all of it, folded into the per-mile rate. What you can still deduct
            separately:
          </p>
          <ul>
            <li>Parking and tolls paid for business trips (keep the receipts)</li>
            <li>Interest on a car loan, prorated by business use</li>
            <li>Personal property tax on the vehicle, prorated</li>
            <li>The business share of a delivery bag, mount, or a separate commercial policy</li>
          </ul>
          <p>
            What you cannot do is take the rate and also deduct the same fuel, insurance or repair costs. That is
            double-dipping, and it is the first thing a reviewer checks when line 9 looks large.
          </p>

          <h2>The paper trail that actually matters</h2>
          <p>
            Publication 463 sets the bar: a record made at or near the time of the trip showing date, miles, destination
            and business purpose. Two more figures support the vehicle itself — odometer readings at the start and end
            of the year, and total miles driven. Without those, the business-use percentage is an assertion rather than
            a calculation.
          </p>
          <p>
            Practical version: log trips as they happen in{" "}
            <Link href="/mileage-log/">a free log that exports CSV</Link>, photograph the odometer on January 1, and
            keep the exports in the same folder as your bank statements. That is a defensible package, and it costs
            nothing.
          </p>

          <h2>Choices that lock in early</h2>
          <p>
            The first year you use a vehicle for business decides your flexibility. Take the standard rate in that year
            and you may generally switch to actual expenses in a later year. Use actual expenses first — including
            bonus depreciation or a section 179 deduction — and you cannot go back to the standard rate for that
            vehicle. For a used car with low depreciation, the standard rate is usually the simpler win; for a new
            expensive vehicle, run both.{" "}
            <Link href="/standard-mileage-vs-actual-expense-method/">Compare the two methods here.</Link>
          </p>

          <h2>2027 rate status</h2>
          <p>
            2027&apos;s standard rate is not published yet — the IRS normally announces in December. File 2026 at the
            2026 rates ({prior.business}¢ then {current.business}¢), and check the{" "}
            <Link href="/irs-mileage-rate-2027/">2027 tracker</Link> before you compute anything for next year.
          </p>
        </div>

        <AdSlot slot="schedule-c-mid" className="mt-10" />
        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
