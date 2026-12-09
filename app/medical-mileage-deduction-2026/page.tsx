import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, deduction, prior, rates, usd } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Medical Mileage Deduction 2026: 23.5¢ per Mile",
  description:
    "The IRS pays 23.5¢ per mile for medical travel in the second half of 2026 (20.5¢ in the first half). Which trips qualify, the 7.5% AGI floor, and why most filers see no benefit.",
  alternates: { canonical: "/medical-mileage-deduction-2026/" },
  openGraph: { title: "Medical mileage deduction 2026", description: "Which medical trips count, the AGI floor, and the math that decides whether it matters.", url: "/medical-mileage-deduction-2026/" },
};

const faqs: FaqItem[] = [
  {
    q: "What is the medical mileage rate for 2026?",
    a: `23.5¢ per mile for July 1 – December 31, 2026 and 20.5¢ per mile for January 1 – June 30, 2026. The medical rate moves with the business rate, unlike the charitable rate, which is fixed at ${current.charity}¢.`,
  },
  {
    q: "Can I deduct medical mileage if I take the standard deduction?",
    a: "No. Medical mileage is part of the itemized medical expense deduction on Schedule A, so it only helps if you itemize. With the standard deduction where it is, most filers do not itemize at all.",
  },
  {
    q: "Does the 7.5% AGI floor include the mileage?",
    a: "Yes. The mileage converts to dollars at the rate, and that amount joins your other medical expenses; only the portion above 7.5% of adjusted gross income counts. A mile worth 23.5¢ still has to clear the same threshold as a doctor's bill.",
  },
  {
    q: "Do trips to visit a relative in hospital count?",
    a: "Generally the mileage of the patient counts, not of the visitor. Travel to visit a patient is a common myth; the deduction is for travel to obtain medical care for the taxpayer or a dependent.",
  },
  {
    q: "Can I deduct parking and tolls on medical trips?",
    a: "Yes, separately from the mileage — parking fees and tolls paid for medical travel are added to medical expenses on their own, rather than folded into the per-mile rate.",
  },
];

export default function MedicalPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Medical mileage deduction 2026", href: "/medical-mileage-deduction-2026/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Medical Mileage Deduction 2026",
          description: metadata.description,
          url: `${SITE.url}/medical-mileage-deduction-2026/`,
          datePublished: "2026-11-26",
          dateModified: rates.meta.lastVerified,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "Medical mileage deduction 2026", href: "/medical-mileage-deduction-2026/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Schedule A · itemized</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Medical Mileage Deduction 2026
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            Medical travel pays <strong>{current.medical}¢ per mile</strong> from July 1, 2026 — up from{" "}
            {prior.medical}¢ in the first half of the year. It is the least claimed deduction in the code, mostly
            because the AGI floor swallows it.
          </p>
        </header>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Stat label="July – Dec 2026" value={`${current.medical}¢`} />
          <Stat label="Jan – June 2026" value={`${prior.medical}¢`} />
          <Stat label="AGI floor" value="7.5%" sub="of adjusted gross income" />
        </div>

        <div className="prose-body mt-8 max-w-prose65">
          <h2>Which trips count</h2>
          <p>
            The test is whether the drive was to obtain medical care for you, your spouse or a dependent. In practice
            that covers:
          </p>
          <ul>
            <li>Visits to doctors, dentists, specialists, physical therapy, chiropractors</li>
            <li>Trips to a hospital, clinic, lab or imaging centre</li>
            <li>Picking up prescriptions or medical equipment</li>
            <li>Travel to mental health treatment and addiction treatment</li>
            <li>Travel to a nursing home or assisted living facility where you, your spouse or a dependent lives</li>
          </ul>
          <p>And it does not cover:</p>
          <ul>
            <li>Visiting a patient in hospital — the patient&apos;s travel counts, the visitor&apos;s does not</li>
            <li>Driving to the gym, a yoga class or anything for general health rather than treatment</li>
            <li>Cosmetic procedures that are not medically necessary</li>
          </ul>

          <h2>The arithmetic, honestly</h2>
          <p>
            Suppose you drove 1,200 medical miles in the second half of 2026 at {current.medical}¢: that is{" "}
            <strong>{usd(deduction(1200, current.medical))}</strong>. Add $3,000 of doctor bills and copays and you have{" "}
            {usd(3000 + deduction(1200, current.medical))} of medical expenses. If your adjusted gross income is
            $72,000, the 7.5% floor is {usd(72000 * 0.075)} — so only{" "}
            {usd(Math.max(0, 3000 + deduction(1200, current.medical) - 72000 * 0.075))} of that is actually deductible,
            and only if your itemized total beats the standard deduction.
          </p>
          <p>
            That is why the medical rate exists but rarely changes an outcome. It is worth claiming when you already
            itemize for other reasons — mortgage interest, state taxes, charitable gifts — and when your medical spending
            is large relative to your income. Otherwise it is arithmetic that loses to the standard deduction.
          </p>

          <h2>Keeping the record</h2>
          <p>
            Log the trip when you drive it: date, destination, provider, round-trip miles. Claiming $40 of mileage
            eight months later with no note is the kind of line that gets examined, because there is nothing to examine.
            The <Link href="/mileage-log/">free mileage log</Link> has a medical purpose built in and totals it
            separately from business miles.
          </p>
          <p>
            Parking and tolls on medical trips go in separately, and so does the cost of public transport or a hired car
            where driving was not possible. Those are not per-mile amounts, so keep the receipts.
          </p>

          <h2>Not to be confused with business mileage</h2>
          <p>
            If you drive to a medical appointment during a workday, that trip is medical, not business. Mixing the two
            inflates the Schedule C line that gets the most scrutiny. Use the{" "}
            <Link href="/mileage-deduction-calculator/">business calculator</Link> for {current.business}¢ miles and keep
            medical miles on a separate line.
          </p>
        </div>

        <AdSlot slot="medical-mid" className="mt-10" />
        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
      {sub ? <p className="text-xs text-slate-500">{sub}</p> : null}
    </div>
  );
}
