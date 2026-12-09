import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import RateAlert from "@/components/RateAlert";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, deduction, isPublished2027, prior, rates, usd } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: isPublished2027
    ? `IRS Mileage Rate 2027: ${current.business}¢ per Mile, Official Announcement`
    : "IRS Mileage Rate 2027: Announcement Date, Status and What to Use Now",
  description:
    "No 2027 IRS standard mileage rate has been announced yet. Track the announcement date, see the rate in effect (76¢/mile), and know exactly what to do with 2026 miles while you wait.",
  alternates: { canonical: "/irs-mileage-rate-2027/" },
  openGraph: {
    title: "IRS Mileage Rate 2027 — announcement status",
    description: "Announcement status, what to use today, and how the 2027 rate will be applied once published.",
    url: "/irs-mileage-rate-2027/",
    images: [{ url: "/og/2027.png", width: 1200, height: 630, alt: "IRS mileage rate 2027 announcement tracker" }],
  },
};

const faqs: FaqItem[] = [
  {
    q: "When will the IRS announce the 2027 mileage rate?",
    a: `The IRS has not announced a date. In recent years the standard mileage rate for the following year has been published in December — the 2026 rate came in ${prior.announcementId} and the mid-2026 increase in ${current.announcementId}. We expect the 2027 notice ${rates.year2027.expectedWindow} and update this page within minutes of it appearing on IRS.gov.`,
  },
  {
    q: "Will the 2027 rate be higher or lower than 76¢?",
    a: "We do not know, and anyone quoting an exact 2027 number today is guessing. The rate follows fuel prices, depreciation and insurance costs, which is why 2026 was raised mid-year from 72.5¢ to 76¢. The honest answer until the notice lands: plan with 76¢ and re-run the math when the number is official.",
  },
  {
    q: "Can I use the 2027 rate on my 2026 tax return?",
    a: `No. Each year's rate applies to miles driven in that year. Miles you drove in 2026 are deducted at ${prior.business}¢ (Jan 1 – Jun 30) or ${current.business}¢ (Jul 1 – Dec 31), regardless of when you file or when the 2027 rate is announced.`,
  },
  {
    q: "Does the 2027 rate apply from January 1, 2027?",
    a: "Yes, normally. An annual standard mileage notice sets a rate that applies to the whole calendar year, starting January 1. The exception is a mid-year increase like the one in IR-2026-29, which splits the year and must be applied by date of travel.",
  },
  {
    q: "Where will the 2027 rate be published first?",
    a: `On the IRS standard mileage rates page and in a news release (an "IR-20xx-xxx" number). We track that page as the source of truth; our own table is copied from it the same day.`,
  },
];

export default function Rate2027Page() {
  const h1 = isPublished2027
    ? `IRS Mileage Rate 2027: ${current.business}¢ Per Mile`
    : "IRS Mileage Rate 2027: Not Announced Yet — Here Is What to Use Instead";

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "IRS mileage rate 2027", href: "/irs-mileage-rate-2027/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: h1,
          description: metadata.description,
          url: `${SITE.url}/irs-mileage-rate-2027/`,
          datePublished: "2026-11-20",
          dateModified: rates.meta.lastVerified,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "IRS mileage rate 2027", href: "/irs-mileage-rate-2027/" }]} />

        <header className="pb-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Rate tracker</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">{h1}</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            {isPublished2027
              ? `The IRS has published the 2027 standard mileage rate at ${current.business}¢ per business mile, effective January 1, 2027.`
              : `Three facts, in order: the 2027 rate does not exist yet, the rate to use today is ${current.business}¢ per business mile, and anything you drive in 2026 will never be deducted at a 2027 rate.`}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Checked {rates.meta.lastVerifiedHuman} · source:{" "}
            <a className="underline" href={rates.meta.sourceUrl} target="_blank" rel="noopener nofollow">
              IRS.gov standard mileage rates
            </a>
          </p>
        </header>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Stat label="2027 business rate" value={isPublished2027 ? `${current.business}¢` : "Not published"} tone={isPublished2027 ? "good" : "warn"} />
          <Stat label="Rate in effect now" value={`${current.business}¢`} sub={current.periodLabel} tone="good" />
          <Stat label="Previous rate" value={`${prior.business}¢`} sub={prior.periodLabel} />
        </div>

        <div className="prose-body mt-10 max-w-prose65">
          <h2>What the IRS has actually said</h2>
          <p>
            The current edition of the IRS standard mileage rates table lists 2026 as the most recent year, with the
            business rate raised to {current.business}¢ for July 1 – December 31, 2026 in{" "}
            <strong>{current.announcementId}</strong>. That mid-year increase replaced the {prior.business}¢ rate set
            by {prior.announcementId} for the first half of the year. There is no 2027 entry, no 2027 notice, and no
            2027 number anywhere on IRS.gov as of {rates.year2027.asOfHuman}.
          </p>
          <p>
            That is normal for this point in the calendar. The IRS publishes the next year&apos;s rate in December,
            after its annual cost study, and the number then applies from January 1. What is not normal is 2026: the
            agency moved mid-year for the first time in years, which is why anyone who simply looked up
            &ldquo;2026 mileage rate&rdquo; in the summer got a number that was already out of date.
          </p>

          <h2>What to do with your miles while you wait</h2>
          <ol>
            <li>
              <strong>Keep logging miles, do not wait for a rate.</strong> Record the date, the miles and the purpose
              of every business trip as it happens. The rate is applied later; a missing log cannot be recreated.
              Our{" "}
              <Link href="/mileage-log/">free mileage log</Link> stores trips in your browser and exports to CSV.
            </li>
            <li>
              <strong>Split 2026 at June 30.</strong> Anything driven in 2026 is worth {prior.business}¢ before July 1
              and {current.business}¢ after. A single annual total will overstate or understate your deduction.
            </li>
            <li>
              <strong>Deduct 2026 miles at the 2026 rate.</strong> If you file in early 2027 you may see the 2027
              number plastered across search results — it does not apply retroactively.
            </li>
            <li>
              <strong>Model 2027 at 76¢, then re-run it.</strong> Use the current rate in the{" "}
              <Link href="/mileage-deduction-calculator/">deduction calculator</Link> as a planning floor, and re-run
              it the day the real number is published.
            </li>
          </ol>

          <h2>How the announcement will change this page</h2>
          <p>
            Our rate file is a single JSON record: the 2027 number, the effective period, the notice ID and the source
            URL. When the IRS publishes, we change those four fields and everything else — the headline, the status
            banner, the tables, the calculator default, the structured data — follows automatically. There is no
            second place to edit, which is why the update takes minutes rather than a rebuild.
          </p>
          <div className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
            <p className="font-semibold text-slate-800">What the record looks like today</p>
            <pre className="mt-2 overflow-x-auto rounded-lg bg-white p-3 font-mono text-xs text-slate-700 ring-1 ring-slate-200">
{`"year2027": {
  "status": "unpublished",
  "asOfHuman": "${rates.year2027.asOfHuman}",
  "expectedWindow": "${rates.year2027.expectedWindow}",
  "announcementId": null,
  "sourceUrl": null
}`}
            </pre>
          </div>

          <h2>Non-official scenarios (clearly not a forecast)</h2>
          <p>
            People search for a number, so here is what a 20,000-mile driving year would be worth at a few
            hypothetical 2027 rates. <strong>None of these is an IRS figure.</strong> They exist to show how much the
            rate actually moves your deduction — about {usd(deduction(20000, 1))} per additional cent.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="data-table">
            <caption className="bg-amber-50 px-3 py-2 text-left text-xs font-semibold text-amber-900">
              Hypothetical only — these are not IRS rates and must not be used on a return.
            </caption>
            <thead>
              <tr>
                <th scope="col">If the 2027 rate is…</th>
                <th scope="col" className="text-right">20,000 miles</th>
                <th scope="col" className="text-right">30,000 miles</th>
                <th scope="col" className="text-right">vs today&apos;s {current.business}¢</th>
              </tr>
            </thead>
            <tbody>
              {[76, 77, 78, 80].map((r) => (
                <tr key={r}>
                  <th scope="row" className="!bg-white font-medium">
                    {r}¢ per mile {r === 76 ? "(flat)" : ""}
                  </th>
                  <td className="text-right font-semibold">{usd(deduction(20000, r))}</td>
                  <td className="text-right">{usd(deduction(30000, r))}</td>
                  <td className="text-right text-slate-600">
                    {r === 76 ? "—" : `+${usd(deduction(20000, r - 76))}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <AdSlot slot="rate-2027-mid" className="mt-10" />

        <div className="prose-body mt-10 max-w-prose65">
          <h2>Why the rate changes at all</h2>
          <p>
            The standard mileage rate is not a policy preference; it is an estimate. The IRS calculates the variable
            cost per mile (fuel, tires, maintenance, repairs) from a market study and adds a fixed cost per mile
            (depreciation, insurance, registration, lease payments). When fuel and used-car prices moved sharply,
            the rate followed — hence the {prior.business}¢ → {current.business}¢ jump inside 2026.
          </p>
          <p>
            That also explains why the charitable rate never moves: Congress fixed it at {current.charity}¢ per mile
            in the 1990s, and it is not indexed.
          </p>
        </div>

        <RateAlert />

        <Faq items={faqs} />

        <p className="prose-body mt-10">
          Next: <Link href="/mileage-deduction-calculator/">calculate your deduction</Link> ·{" "}
          <Link href="/mileage-rate-history/">see every rate since 2011</Link> ·{" "}
          <Link href="/standard-mileage-vs-actual-expense-method/">decide between mileage and actual expenses</Link>
        </p>

        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}

function Stat({
  label,
  value,
  sub,
  tone = "neutral",
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "neutral" | "good" | "warn";
}) {
  const styles =
    tone === "good"
      ? "border-brand-300 bg-brand-50"
      : tone === "warn"
        ? "border-amber-300 bg-amber-50"
        : "border-slate-200 bg-white";
  return (
    <div className={`rounded-2xl border p-4 ${styles}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
      {sub ? <p className="text-xs text-slate-600">{sub}</p> : null}
    </div>
  );
}
