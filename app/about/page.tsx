import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { SourceNote } from "@/components/AdSlot";
import { current, prior, rates } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About This Site and Our Data Sources",
  description:
    "How MileageRate2027 sources, verifies and updates IRS standard mileage rates, who runs the site, and exactly what it stores in your browser.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", href: "/about/" }])} />
      <div className="wrap">
        <Breadcrumbs trail={[{ name: "About", href: "/about/" }]} />
        <h1 className="text-3xl font-black sm:text-4xl">About {SITE.name}</h1>

        <div className="prose-body mt-6 max-w-prose65">
          <p>
            {SITE.name} exists for one narrow reason: the IRS standard mileage rate is a small number that four
            different groups of people need on four different schedules, and most pages that rank for it are either
            a press release or a lead-capture form. We publish the number, the history behind it, and tools that
            actually compute.
          </p>

          <h2>Where the numbers come from</h2>
          <p>
            Every rate on this site is copied by hand from the{" "}
            <a href={rates.meta.sourceUrl} target="_blank" rel="noopener nofollow">
              IRS standard mileage rates page
            </a>
            , which cites the news release that set each rate. We record the notice identifier (for example{" "}
            <strong>{current.announcementId}</strong> for the {current.periodLabel} rate) next to the figure so anyone
            can check it in seconds. Background rules — what the rate covers, what records are required — come from{" "}
            <a href="https://www.irs.gov/publications/p463" target="_blank" rel="noopener nofollow">
              Publication 463
            </a>
            .
          </p>
          <p>
            Our copy was last verified on {rates.meta.lastVerifiedHuman}. If you find a number that disagrees with
            IRS.gov, that is a bug and we want to know: email{" "}
            <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
          </p>

          <h2>How updates work</h2>
          <p>
            All rates live in a single JSON file. The 2027 announcement changes four fields — the rate, the period,
            the notice identifier and the source link — and the headline, the status banner, every table, the
            calculator default and the structured data all follow from that file. There is no second copy to forget.
            In practice this means the site is correct within minutes of the IRS publishing, not within a week.
          </p>

          <h2>What we do not do</h2>
          <ul>
            <li>We do not publish a 2027 number before the IRS does. Hypothetical figures are labelled as such.</li>
            <li>We do not give tax advice, and we are not a preparer. Every page ends with the same caveat for a reason.</li>
            <li>We do not ask for an account to use a calculator or a log.</li>
            <li>We do not upload your mileage data. The log runs entirely in your browser.</li>
          </ul>

          <h2>Current rate status</h2>
          <p>
            The rate in effect is <strong>{current.business}¢ per business mile</strong> ({current.periodLabel}),
            following {prior.business}¢ ({prior.periodLabel}). No 2027 rate has been published as of{" "}
            {rates.year2027.asOfHuman}; the IRS normally announces in December. See the{" "}
            <Link href="/irs-mileage-rate-2027/">2027 tracker</Link> for the current state.
          </p>

          <h2>Independence</h2>
          <p>
            We are not affiliated with the IRS, Uber, DoorDash, Instacart, or any tax software vendor. The site is
            supported by advertising and by affiliate links to mileage apps where we mention them; those links never
            change a rate or an opinion. Where a product is mentioned in a comparison, it is because it is relevant to
            the arithmetic on that page.
          </p>
        </div>

        <SourceNote updated={rates.meta.lastVerifiedHuman} />
      </div>
    </>
  );
}
