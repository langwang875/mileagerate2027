import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, deduction, rates, usd } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Standard Mileage vs Actual Expense Method (2026 Numbers)",
  description:
    "A side-by-side comparison of the IRS standard mileage rate and the actual expense method, with worked examples, the first-year rule that locks you in, and how to decide for your car.",
  alternates: { canonical: "/standard-mileage-vs-actual-expense-method/" },
  openGraph: { title: "Standard mileage vs actual expenses", description: "Two methods, one choice, and the first-year rule that decides it for you.", url: "/standard-mileage-vs-actual-expense-method/" },
};

const faqs: FaqItem[] = [
  {
    q: "Which method gives the bigger deduction?",
    a: "It depends on the vehicle. The standard rate wins for older, cheaper or paid-off cars and for low-mileage driving. The actual expense method can win for a new, expensive vehicle with high depreciation, high insurance, or heavy repair costs — but only if business use is high enough to carry the personal share.",
  },
  {
    q: "Can I switch methods?",
    a: "From standard to actual, generally yes in a later year (with Form 4562 and the appropriate depreciation treatment). From actual to standard for the same vehicle, generally no — once depreciation or section 179 has been claimed, the standard rate is off the table for that car.",
  },
  {
    q: "Does the standard rate include depreciation?",
    a: `Yes. The ${current.business}¢ rate embeds a depreciation component. That is why switching out of it later requires adjusting your basis — the model year and the years you used the standard rate both matter.`,
  },
  {
    q: "What about a leased car?",
    a: "If you lease, the standard rate requires the lease-value reduction for cars above a set value, and the actual expense method requires including the monthly payment. Both are calculations worth doing with software or a preparer rather than by hand.",
  },
];

export default function ComparePage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Standard vs actual expense", href: "/standard-mileage-vs-actual-expense-method/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Standard Mileage vs Actual Expense Method",
          description: metadata.description,
          url: `${SITE.url}/standard-mileage-vs-actual-expense-method/`,
          datePublished: "2026-11-26",
          dateModified: rates.meta.lastVerified,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "Standard vs actual expense", href: "/standard-mileage-vs-actual-expense-method/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Method choice · one-way door</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Standard Mileage vs Actual Expense Method
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            One method pays {current.business}¢ for every business mile. The other asks you to add up every receipt and
            take your business share. The cheaper-looking choice is not always the bigger deduction — and one of them
            is hard to leave.
          </p>
        </header>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="data-table">
            <caption className="bg-slate-50 px-3 py-2 text-left text-sm text-slate-600">
              The two methods side by side, for a self-employed filer on Schedule C
            </caption>
            <thead>
              <tr>
                <th scope="col">&nbsp;</th>
                <th scope="col">Standard mileage</th>
                <th scope="col">Actual expenses</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="!bg-white">How you compute it</th>
                <td>Business miles × {current.business}¢</td>
                <td>All vehicle costs × business-use %</td>
              </tr>
              <tr>
                <th scope="row" className="!bg-white">Records needed</th>
                <td>Date, miles, purpose per trip</td>
                <td>Every receipt, plus mileage for the percentage</td>
              </tr>
              <tr>
                <th scope="row" className="!bg-white">Covers</th>
                <td>Fuel, insurance, repairs, depreciation, registration — all in</td>
                <td>Whatever you actually paid, split by use</td>
              </tr>
              <tr>
                <th scope="row" className="!bg-white">Can you add fuel on top?</th>
                <td className="text-red-700">No</td>
                <td className="text-slate-600">Already included</td>
              </tr>
              <tr>
                <th scope="row" className="!bg-white">Switching later</th>
                <td>Generally yes, to actual</td>
                <td className="font-semibold text-red-700">Generally no, not back</td>
              </tr>
              <tr>
                <th scope="row" className="!bg-white">Best for</th>
                <td>Older, cheaper or paid-off cars; low mileage</td>
                <td>New, expensive cars; high depreciation; heavy repairs</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="prose-body mt-10 max-w-prose65">
          <h2>Two worked examples</h2>
          <h3>Example A — a paid-off 2016 sedan, 18,000 business miles</h3>
          <p>
            Standard: 18,000 × {current.business}¢ = <strong>{usd(deduction(18000, current.business))}</strong>.
            Actual expenses on that car might be $5,400 of fuel, insurance, repairs and registration for the year. At
            80% business use that is $4,320 — already {usd(deduction(18000, current.business) - 4320)} less than the
            standard rate, and you had to keep every receipt. Standard wins clearly.
          </p>
          <h3>Example B — a new $52,000 SUV, 18,000 business miles</h3>
          <p>
            Standard: the same <strong>{usd(deduction(18000, current.business))}</strong>. Actual expenses include
            fuel, insurance, registration and a big first-year depreciation or section 179 claim. On a financed SUV at
            80% business use, that combination can easily exceed $12,000 in year one — more than the standard rate
            pays. But you have now committed to the actual method for that vehicle, and you will need to defend the
            business-use percentage, because depreciation is where audits concentrate.
          </p>

          <h2>The decision in practice</h2>
          <ol>
            <li>
              <strong>Is the car worth less than about $25,000, or paid off?</strong> Take the standard rate and move on.
              The paperwork alone justifies it.
            </li>
            <li>
              <strong>Did you buy a new or expensive vehicle this year?</strong> Run both. Have a preparer compute the
              actual method including depreciation before you file; the answer is often not obvious.
            </li>
            <li>
              <strong>Do you have a separate vehicle for personal use?</strong> That pushes business use toward 100% and
              makes the actual method far more attractive.
            </li>
            <li>
              <strong>Will you keep this car for years?</strong> The one-way door only bites if you dislike the actual
              method later. Model your three-year total, not just year one.
            </li>
          </ol>

          <h2>Records decide more than the method does</h2>
          <p>
            Whatever you choose, the number that gets tested is your business-use percentage, and that comes from a
            mileage record. A driver claiming 90% business use with no log has a problem a method choice cannot fix. The{" "}
            <Link href="/mileage-log/">free log</Link> exports the CSV that supports the percentage, and the{" "}
            <Link href="/mileage-deduction-calculator/">calculator</Link> handles the standard-rate arithmetic including
            the 2026 split.
          </p>

          <h2>Where the 2027 rate fits</h2>
          <p>
            You cannot compare methods across years without the right rate for each. 2027&apos;s rate is not published
            yet — see the <Link href="/irs-mileage-rate-2027/">2027 tracker</Link> — so for now plan with{" "}
            {current.business}¢ and re-run the comparison when it is announced.
          </p>
        </div>

        <AdSlot slot="compare-mid" className="mt-10" />
        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
