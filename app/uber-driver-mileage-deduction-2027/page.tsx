import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, deduction, prior, rates, usd } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Uber Driver Mileage Deduction 2027: What You Can Claim",
  description:
    "How Uber drivers claim mileage on Schedule C, why the app's mileage number usually undercounts, and what the 2026 / 2027 rate is worth on a typical driving year.",
  alternates: { canonical: "/uber-driver-mileage-deduction-2027/" },
  openGraph: { title: "Uber driver mileage deduction 2027", description: "The four numbers that decide your deduction, and the app figure that is often too low.", url: "/uber-driver-mileage-deduction-2027/" },
};

const faqs: FaqItem[] = [
  {
    q: "Is the mileage estimate in my Uber earnings enough for my tax return?",
    a: "Treat it as a cross-check, not a record. Platform figures are built from trips the app tracked, so they typically miss the deadhead miles that make up a large share of a driver's day — driving to a pickup area, repositioning between trips, and the drive home at the end of a shift. Your own contemporaneous log is the defensible number.",
  },
  {
    q: "Can I deduct miles for both Uber and DoorDash?",
    a: "Yes, they add together on one Schedule C as car and truck expenses, provided you drove the same vehicle for business only. Passenger miles and delivery miles are both business miles at the same rate.",
  },
  {
    q: "Do I deduct mileage on top of gas and insurance?",
    a: `No. The ${current.business}¢ standard rate already includes fuel, insurance, repairs, depreciation and registration. Deducting the rate and also itemising fuel is the single most common double-dip on gig returns.`,
  },
  {
    q: "What rate do I use for 2027 driving?",
    a: `Whatever the IRS publishes for 2027, expected ${rates.year2027.expectedWindow}. Until then, ${current.business}¢ is the only official number.`,
  },
];

export default function UberPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Uber driver mileage deduction 2027", href: "/uber-driver-mileage-deduction-2027/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Uber Driver Mileage Deduction 2027",
          description: metadata.description,
          url: `${SITE.url}/uber-driver-mileage-deduction-2027/`,
          datePublished: "2026-11-25",
          dateModified: rates.meta.lastVerified,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "Uber driver mileage deduction 2027", href: "/uber-driver-mileage-deduction-2027/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Rideshare · Schedule C</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Uber Driver Mileage Deduction 2027
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            Your biggest expense is the one nobody sends you a receipt for. At{" "}
            <strong>{current.business}¢ per business mile</strong>, 25,000 driving miles is a{" "}
            <strong>{usd(deduction(25000, current.business))}</strong> deduction — and most drivers claim a number
            well below what they actually drove.
          </p>
        </header>

        <div className="prose-body mt-8 max-w-prose65">
          <h2>The four numbers that decide your deduction</h2>
          <p>
            Uber income arrives on a 1099-NEC or in your annual tax summary. The deduction side is yours to build, and
            it comes down to four figures:
          </p>
          <ol>
            <li>
              <strong>Total miles driven during the year</strong> — from your odometer at January 1 and December 31.
            </li>
            <li>
              <strong>Business miles</strong> — every mile driven with the app on, including the empty miles between
              trips.
            </li>
            <li>
              <strong>The rate</strong> — {prior.business}¢ for January 1 – June 30, 2026 and {current.business}¢ for
              July 1 – December 31, 2026. 2027&apos;s rate is not published yet.
            </li>
            <li>
              <strong>The percentage</strong> — business miles ÷ total miles. It matters even under the standard
              method, because it is what the IRS asks you to substantiate.
            </li>
          </ol>

          <h2>Why the app&apos;s number is usually low</h2>
          <p>
            Apps measure what the app can see: the trip it matched you to. Everything else — driving from home to a
            busy zone, repositioning after a drop-off, running an errand mid-shift with the app off, the drive home —
            is business driving that never appears in the platform record. On a typical 8-hour shift that deadhead
            time can be a fifth of the miles.
          </p>
          <p>
            That does not mean inflating the number. It means logging the trips yourself, including the ones the app
            does not track, and keeping the log. The{" "}
            <Link href="/mileage-log/">free mileage log</Link> is built for exactly this: add a trip at the end of each
            leg, export the CSV monthly.
          </p>

          <h2>What it is worth on a real driving year</h2>
          <div className="not-prose my-5 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Business miles in 2026</th>
                  <th scope="col" className="text-right">Deduction at {current.business}¢</th>
                  <th scope="col" className="text-right">Tax saved at 22%</th>
                  <th scope="col" className="text-right">At 12%</th>
                </tr>
              </thead>
              <tbody>
                {[10000, 20000, 30000, 40000].map((m) => (
                  <tr key={m}>
                    <th scope="row" className="!bg-white font-medium">{m.toLocaleString()}</th>
                    <td className="text-right font-semibold">{usd(deduction(m, current.business))}</td>
                    <td className="text-right text-slate-600">{usd(deduction(m, current.business) * 0.22)}</td>
                    <td className="text-right text-slate-600">{usd(deduction(m, current.business) * 0.12)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">
            Illustrative only — full-year 2026 miles use the split rate and will differ slightly. Your bracket depends
            on total income, not on driving alone.
          </p>

          <h2>Standard method or actual expenses?</h2>
          <p>
            For most rideshare drivers on a modestly priced car the standard rate wins, and it is far easier to
            substantiate. The actual-expense method (fuel, insurance, repairs, depreciation × business-use percentage)
            can beat it on a newer, expensive vehicle or one with heavy early depreciation. The catch: once you take the
            standard rate in the first year the car is used for business, you can generally switch to actual expenses
            later, but not the reverse. Read{" "}
            <Link href="/standard-mileage-vs-actual-expense-method/">the comparison</Link> before you decide for a new
            car.
          </p>

          <h2>2027 planning</h2>
          <p>
            The 2027 rate is not published yet. Do not file a 2027 estimate at a guessed number, and do not apply a
            2027 rate to 2026 miles. Keep logging through December; when the IRS announces, the{" "}
            <Link href="/irs-mileage-rate-2027/">2027 rate tracker</Link> and the{" "}
            <Link href="/mileage-deduction-calculator/">calculator</Link> update the same day.
          </p>
        </div>

        <AdSlot slot="uber-mid" className="mt-10" />
        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
