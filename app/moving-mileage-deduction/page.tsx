import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, deduction, prior, rates, usd } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Moving Mileage Deduction: Who Qualifies in 2026 (23.5¢)",
  description:
    "Moving mileage pays 23.5¢ per mile from July 1, 2026 — but only for active-duty military moving on orders. The rules, Form 3903, and what everyone else can claim.",
  alternates: { canonical: "/moving-mileage-deduction/" },
  openGraph: { title: "Moving mileage deduction", description: "23.5¢ per mile for military moves — and why most movers cannot claim it.", url: "/moving-mileage-deduction/" },
};

const faqs: FaqItem[] = [
  {
    q: "Can anyone deduct moving mileage?",
    a: "Only members of the armed forces on active duty who move under military orders, plus their spouses and dependents under specific circumstances. The deduction for other taxpayers has not been available since the 2018 tax year, and it should not be claimed without confirming the current rule for your filing year.",
  },
  {
    q: "What is the moving mileage rate for 2026?",
    a: `23.5¢ per mile from July 1, 2026 and 20.5¢ per mile from January 1 – June 30, 2026. It matches the medical rate, not the business rate.`,
  },
  {
    q: "Which form do I use?",
    a: "Form 3903, Moving Expenses. It reports the miles, the travel and lodging costs, and any storage or shipping costs, and the result flows to your return.",
  },
  {
    q: "Can I deduct lodging and meals on the move?",
    a: "Lodging during the move is a moving expense; meals are not deductible. Keep fuel out of the total if you are using the per-mile rate — the rate already includes it.",
  },
];

export default function MovingPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Moving mileage deduction", href: "/moving-mileage-deduction/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Moving Mileage Deduction",
          description: metadata.description,
          url: `${SITE.url}/moving-mileage-deduction/`,
          datePublished: "2026-11-26",
          dateModified: rates.meta.lastVerified,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "Moving mileage deduction", href: "/moving-mileage-deduction/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Military only · Form 3903</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">Moving Mileage Deduction</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            Military moves pay <strong>{current.moving}¢ per mile</strong> from July 1, 2026. If you are not moving on
            orders, this deduction is not available to you — and that is the whole story.
          </p>
        </header>

        <div className="prose-body mt-8 max-w-prose65">
          <h2>Who qualifies</h2>
          <p>
            The moving expense deduction survives for one group: active-duty members of the armed forces who move
            because of a permanent change of station order. The mileage rate applies to the drive, and the related travel
            costs, lodging and storage are handled on the same form.
          </p>
          <p>
            For everyone else — a new job in another city, a first apartment, a house purchase, a remote-work relocation
            — the deduction has not been available since the 2018 tax year under the Tax Cuts and Jobs Act. That
            suspension has been extended repeatedly, and it is worth confirming the rule for the specific year you are
            filing, because it has changed before and will change again.
          </p>

          <h2>What the move covers</h2>
          <ul>
            <li>
              Driving from the old home to the new one, at {prior.medical}¢ (first half of 2026) or {current.moving}¢
              (second half). Use the rate by date of travel if the drive straddles the boundary — it will, for most
              people, be a one-day event, so check the date.
            </li>
            <li>Lodging on the way, but not meals</li>
            <li>Shipping household goods, including in-transit storage</li>
            <li>Connecting and disconnecting utilities at the new home, if required by the move</li>
          </ul>
          <p>
            What does not count: meals, house-hunting trips before the move, closing costs, or the cost of selling the
            old home. Those either never qualified or belong on a different schedule.
          </p>

          <h2>Distance and timing rules</h2>
          <p>
            The traditional moving test requires the new workplace to be at least 50 miles farther from the old home
            than the old workplace was, and the taxpayer to work full time in the new area for a substantial period.
            Those rules still frame the military analysis and are why a short intra-city move never qualifies, however
            many trips it takes in a truck.
          </p>

          <h2>Record keeping for a move</h2>
          <p>
            A move is one of the few events where a single log covers a lot: odometer at departure, odometer at arrival,
            the route, dates, and hotel receipts. If you are moving on orders, add the orders themselves and the PCS
            paperwork — that is the piece that makes the deduction exist.
          </p>
          <p>
            For the mileage, the <Link href="/mileage-log/">free log</Link> has a moving purpose with the correct rate
            applied, so the drive is captured in the same CSV as the rest of your year.
          </p>

          <h2>Related</h2>
          <p>
            Civilian business travel is a different question entirely — see the{" "}
            <Link href="/irs-mileage-rate-2027/">current business rate</Link> and the{" "}
            <Link href="/mileage-deduction-calculator/">business calculator</Link>. Medical travel, which shares the same
            rate, is covered in the{" "}
            <Link href="/medical-mileage-deduction-2026/">medical mileage guide</Link>.
          </p>

          <div className="not-prose my-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
            <strong>Check before you claim.</strong> Moving-expense rules have been rewritten several times. Confirm the
            current status for your filing year on IRS.gov or with a preparer before putting a figure on Form 3903.
          </div>
        </div>

        <AdSlot slot="moving-mid" className="mt-10" />
        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
