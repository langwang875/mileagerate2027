import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import MileageLog from "@/components/MileageLog";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, rates } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Mileage Log — No Account, Exports to CSV and PDF",
  description:
    "A compliance-ready mileage log that runs in your browser. Record date, route, purpose and miles, see your deduction at the official IRS rate, export CSV or print to PDF. Nothing is uploaded.",
  alternates: { canonical: "/mileage-log/" },
  openGraph: {
    title: "Free mileage log — stays in your browser",
    description: "Log trips in seconds, export CSV or PDF, no sign-up and no upload.",
    url: "/mileage-log/",
    images: [{ url: "/og/log.png", width: 1200, height: 630, alt: "Free mileage log tool" }],
  },
};

const faqs: FaqItem[] = [
  {
    q: "Where is my mileage data stored?",
    a: "In your browser's local storage, on your device. There is no account, no server and no upload — we cannot see your trips. Export the CSV weekly if you want a copy you control, because clearing browser data will erase the log.",
  },
  {
    q: "Is this log good enough for an audit?",
    a: "It records the four things Publication 463 asks for: date, miles, destination or route, and business purpose. What makes a log survive is timing — enter trips the day you drive them. A record built the night before a meeting with an auditor is the one that fails.",
  },
  {
    q: "Can I open the CSV in Excel, Numbers or Google Sheets?",
    a: "Yes. It is plain UTF-8 CSV with a header row, one row per trip, the rate applied and a totals row. Any spreadsheet opens it without configuration.",
  },
  {
    q: "Does it work on my phone?",
    a: "Yes — the log is designed phone-first because that is where trips happen. Add it to your home screen from the browser menu and it opens like an app. Data stays on that device, so log on one device rather than switching between phone and laptop.",
  },
  {
    q: "What rate does the total use after the 2027 announcement?",
    a: `The log applies the rate in effect today (${current.business}¢ business, ${current.medical}¢ medical, ${current.charity}¢ charity) and updates with the site the day the IRS publishes. Exported CSVs keep the rate that was applied, so past exports remain a faithful record.`,
  },
];

export default function LogPage() {
  const steps = [
    { name: "Enter each trip when you finish it", text: "Date, route, purpose and miles. Ten seconds, while the trip is still fresh." },
    { name: "Pick the purpose honestly", text: "Business, medical, moving (military) or charity — the rate changes with the purpose, and the totals are broken out by purpose for your return." },
    { name: "Export the CSV every week or two", text: "One click produces a file you can email to an accountant or drop in cloud storage." },
    { name: "Print to PDF at tax time", text: "The print view strips navigation and formats the table for the preparer, which is accepted as a contemporaneous record." },
  ];

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Free mileage log", href: "/mileage-log/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to keep a mileage log the IRS accepts",
          totalTime: "PT10S",
          step: steps.map((s) => ({ "@type": "HowToStep", name: s.name, text: s.text })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Free Mileage Log",
          url: `${SITE.url}/mileage-log/`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
          featureList: "Local-only mileage log, CSV export, print to PDF, IRS rate totals",
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "Free mileage log", href: "/mileage-log/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Private by design</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">Free Mileage Log</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            No account, no app install, no upload. Log the trip, and the deduction adds itself up at the official IRS
            rate — <strong>{current.business}¢ per business mile</strong> today.
          </p>
        </header>

        <div className="mt-6">
          <MileageLog />
        </div>

        <div className="prose-body mt-10 max-w-prose65">
          <h2>What the IRS actually requires in a log</h2>
          <p>
            Publication 463 asks for records made <em>at or near the time</em> of the trip that show the date, the
            miles driven, and the business purpose — plus the destination. It does not ask for a specific format, a
            specific app, or a specific receipt. A spreadsheet with those four columns is as valid as a paid product;
            what fails in practice is the reconstructed total nobody can support.
          </p>
          <p>
            Two additional records matter for vehicles: the odometer reading at the start of the year and at the end,
            and the total miles driven for the year. Those establish your business-use percentage if you ever switch to
            the actual expense method. Write them on the same page as your log.
          </p>

          <h2>How trips turn into a number</h2>
          <p>
            Every trip is at the rate for its purpose: business miles at {current.business}¢, medical at{" "}
            {current.medical}¢, moving at {current.moving}¢ and charity at {current.charity}¢. The log totals each
            purpose separately, so the CSV is ready for Schedule C line 9 and, where they apply, the medical or
            charitable lines on Schedule A.
          </p>
          <p>
            If your year splits across a rate change — as 2026 does on July 1 — export before the change, or add a
            note. The safest habit with any rate change is a fresh export on the last day of the old rate.
          </p>

          <h2>Why we do not sync it to an account</h2>
          <p>
            Every mileage app that stores your trips on a server has to keep your location history, your clients and
            your earnings. A log needs none of that. This one keeps everything in local storage, which means the honest
            trade-off is yours to manage: export regularly, and keep the CSV somewhere you would keep a receipt.{" "}
            <Link href="/about/">Here is exactly what the site stores.</Link>
          </p>
        </div>

        <AdSlot slot="log-mid" className="mt-10" />

        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
