import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import ReimbursementCalculator from "@/components/ReimbursementCalculator";
import Faq, { faqSchema, type FaqItem } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { AdSlot, SourceNote } from "@/components/AdSlot";
import { current, rates } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mileage Reimbursement Calculator (IRS Rate 76¢, 2026)",
  description:
    "Work out what an employer owes for business, medical, moving or charitable miles at the official IRS rate — or at a company rate of your own. Free, instant, no sign-up.",
  alternates: { canonical: "/mileage-reimbursement-calculator/" },
  openGraph: {
    title: "Mileage reimbursement calculator",
    description: "Miles × the right IRS rate, with the tax-free threshold shown.",
    url: "/mileage-reimbursement-calculator/",
    images: [{ url: "/og/reimbursement.png", width: 1200, height: 630, alt: "Mileage reimbursement calculator" }],
  },
};

const faqs: FaqItem[] = [
  {
    q: "Is mileage reimbursement taxable to the employee?",
    a: `Reimbursements at or below the IRS standard mileage rate under an accountable plan are generally not taxable income. Amounts above ${current.business}¢ per business mile can be treated as taxable wages. The calculator shows how far a rate sits above or below that threshold.`,
  },
  {
    q: "Does my employer have to use the IRS rate?",
    a: "No. A company may set its own rate, or pay a flat car allowance. The IRS rate matters because it is the benchmark for tax-free treatment, and because it is the figure a self-employed driver deducts instead of receiving reimbursement.",
  },
  {
    q: "What if I drive for gig work — is that reimbursement or a deduction?",
    a: "A gig driver is self-employed, so there is no employer to reimburse. Those miles are a business deduction on Schedule C. Use the deduction calculator for that; use this one when someone else owes you money for the miles.",
  },
  {
    q: "How do I handle reimbursement when the rate changes mid-year?",
    a: `Apply the rate in effect on the date of travel. 2026 splits at June 30: ${rates.prior.business}¢ before, ${current.business}¢ after. Run two calculations and add them — a single annual total at one rate will be wrong by real money.`,
  },
];

export default function ReimbursementPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Mileage reimbursement calculator", href: "/mileage-reimbursement-calculator/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Mileage Reimbursement Calculator",
          url: `${SITE.url}/mileage-reimbursement-calculator/`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
        }}
      />

      <div className="wrap">
        <Breadcrumbs trail={[{ name: "Mileage reimbursement calculator", href: "/mileage-reimbursement-calculator/" }]} />

        <header>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">Free tool · no sign-up</p>
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Mileage Reimbursement Calculator
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">
            For anyone who is owed money for driving: employees, volunteers and contractors. Pick the purpose, enter
            the miles, and see the amount at the IRS rate — or at your employer&apos;s.
          </p>
        </header>

        <div className="mt-6">
          <ReimbursementCalculator />
        </div>

        <AdSlot slot="reimbursement-mid" className="mt-10" />

        <div className="prose-body mt-10 max-w-prose65">
          <h2>Reimbursement vs deduction — the distinction that changes the answer</h2>
          <p>
            Reimbursement is money changing hands: someone owes you for miles you drove for them. A deduction is
            money you keep from the government: you spent it, and the tax code lets you subtract it from income. The
            arithmetic looks identical — miles × rate — but the tax outcome is not. Reimbursement at or below the IRS
            rate under an accountable plan is tax-free; a deduction is worth your marginal rate times the amount.
          </p>
          <p>
            That is why an employee with a 76¢ reimbursement is fully whole, while a self-employed driver at a 76¢
            deduction and a 22% bracket keeps only about 17¢ of every 76¢ in tax savings. The deduction still matters —
            it is a real reduction — but it is not a payment.
          </p>

          <h2>What counts as an accountable plan</h2>
          <p>
            Three conditions, all from the regulations: the expense has a business connection, the employee accounts
            for it within a reasonable time, and any excess advance is returned. In practice that means a mileage log
            or expense report, submitted promptly, and a policy that pays the standard rate. When those fail, the
            reimbursement becomes wages and is taxed like wages.
          </p>

          <h2>Multi-period and multi-purpose calculations</h2>
          <p>
            Two common cases break a single calculation. A rate change mid-year (2026 splits at June 30) and a
            mixed-purpose trip. Handle the first by running the calculator once per period and adding. Handle the
            second by splitting the miles by purpose — medical and moving miles reimburse at {current.medical}¢ and{" "}
            {current.moving}¢, not at the business rate.
          </p>
          <p>
            Keep the record for reimbursements exactly as you would for a deduction: date, miles, route, purpose. If
            you are the one paying rather than being paid, the{" "}
            <Link href="/mileage-log/">free mileage log</Link> produces a CSV you can attach to an expense report.
          </p>
        </div>

        <Faq items={faqs} />
        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
