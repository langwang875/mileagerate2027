import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, deduction, prior, rates, usd } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "DoorDash Mileage Deduction (2026 Rate: 76¢ per Mile)",
  description:
    "How DoorDash, Instacart and other delivery drivers claim mileage on Schedule C, how the dash-time miles differ from the app total, and what the current IRS rate is worth.",
  alternates: { canonical: "/doordash-mileage-deduction/" },
  openGraph: { title: "DoorDash mileage deduction", description: "Delivery miles, deadhead miles, and the number you can actually defend.", url: "/doordash-mileage-deduction/" },
};

const faqs: FaqItem[] = [
  {
    q: "What counts as a business mile for delivery driving?",
    a: "Every mile driven to earn from the app: driving to the restaurant, delivering, repositioning to a busy area, and the miles between deliveries. The drive from home to your first zone is generally business if it is not your regular commute; the drive home at the end of a shift is best treated as business only if you were working until you turned back.",
  },
  {
    q: "Does DoorDash report my mileage for taxes?",
    a: "Delivery apps put a mileage estimate in your earnings records and sometimes in an annual tax summary, but it is not a tax document and it is not auditable. Treat it as a check on your own log, not as your return figure.",
  },
  {
    q: "Can I claim mileage if I use a bicycle or scooter?",
    a: "No — the standard mileage rate is for vehicles. Bicycle and scooter costs, such as parts and repairs, can be deducted as ordinary business expenses, but they do not get the per-mile rate.",
  },
  {
    q: "What if I only dash part time?",
    a: "The deduction works per mile, so part-time dashers simply have fewer miles. Log them all the same way; the rate does not care how many hours you worked.",
  },
];

export default function DoorDashPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "DoorDash mileage deduction", href: "/doordash-mileage-deduction/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "DoorDash Mileage Deduction",
          description: metadata.description,
          url: `${SITE.url}/doordash-mileage-deduction/`,
          datePublished: "2026-11-25",
          dateModified: rates.meta.lastVerified,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "DoorDash mileage deduction", href: "/doordash-mileage-deduction/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Delivery · Schedule C</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            DoorDash Mileage Deduction
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            Delivery drivers drive more non-delivery miles than they realise. At{" "}
            <strong>{current.business}¢ per mile</strong>, an extra 300 miles a month is{" "}
            <strong>{usd(deduction(3600, current.business))}</strong> a year in deduction — worth about{" "}
            {usd(deduction(3600, current.business) * 0.22)} in federal tax at 22%.
          </p>
        </header>

        <div className="prose-body mt-8 max-w-prose65">
          <h2>Three kinds of mile, one rate</h2>
          <p>
            A dash is not one trip. It is a chain: the drive to the restaurant, the delivery itself, then the deadhead
            crawl to the next offer. The IRS does not distinguish between them — if the mile was driven to earn from
            the app, it is a business mile at {current.business}¢ (for July 1 – December 31, 2026) or {prior.business}¢
            (January 1 – June 30, 2026).
          </p>
          <ul>
            <li>
              <strong>To the restaurant:</strong> business.
            </li>
            <li>
              <strong>To the customer:</strong> business.
            </li>
            <li>
              <strong>Back to a hotspot with no order:</strong> business.
            </li>
            <li>
              <strong>Home to your first zone and back:</strong> usually business, unless your home base is effectively
              a regular workplace — this is the grey area that catches people.
            </li>
            <li>
              <strong>Any personal errand with the app off:</strong> not business, and mixing them into one total is
              what weakens an otherwise good claim.
            </li>
          </ul>

          <h2>Why "estimated mileage" in the app is not your answer</h2>
          <p>
            Platform estimates are generated from order-level tracking: accepted, picked up, delivered. Everything
            between offers, and the reason you drive a loop around a mall waiting for a ping, is invisible to the app.
            Drivers who use the app figure flat usually leave money on the table — sometimes several thousand miles a
            year — and drivers who inflate to compensate create the record that fails an audit.
          </p>
          <p>
            The resolution is a log you build as you go. Start a trip when you start driving, stop when you park, note
            the offer or zone. The{" "}
            <Link href="/mileage-log/">free browser-based log</Link> takes about ten seconds per entry and exports a CSV
            your preparer can read.
          </p>

          <h2>What a year of dashing is worth</h2>
          <div className="not-prose my-5 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Miles per month</th>
                  <th scope="col" className="text-right">Yearly miles</th>
                  <th scope="col" className="text-right">Deduction at {current.business}¢</th>
                  <th scope="col" className="text-right">Tax saved at 12%</th>
                </tr>
              </thead>
              <tbody>
                {[300, 600, 1000, 1500].map((m) => (
                  <tr key={m}>
                    <th scope="row" className="!bg-white font-medium">{m.toLocaleString()}</th>
                    <td className="text-right">{(m * 12).toLocaleString()}</td>
                    <td className="text-right font-semibold">{usd(deduction(m * 12, current.business))}</td>
                    <td className="text-right text-slate-600">{usd(deduction(m * 12, current.business) * 0.12)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Also deductible, separately from mileage</h2>
          <p>
            The standard rate covers the vehicle. It does not cover the thermal bag, the phone mount, the phone bill
            share used for the app, parking and tolls charged on deliveries, or a delivery-specific insurance rider.
            Those are ordinary business expenses on Schedule C alongside the mileage line — read the list on our{" "}
            <Link href="/schedule-c-mileage-deduction/">Schedule C guide</Link>.
          </p>

          <h2>2027</h2>
          <p>
            2027&apos;s rate does not exist yet; the IRS normally announces in December. Keep logging 2026 miles so the
            return is ready in January, and file 2027 miles at the 2027 rate when it lands — see the{" "}
            <Link href="/irs-mileage-rate-2027/">2027 tracker</Link>.
          </p>
        </div>

        <AdSlot slot="doordash-mid" className="mt-10" />
        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
