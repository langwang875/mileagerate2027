import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { rates } from "@/lib/rates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What MileageRate2027 stores, what it does not, and how the mileage log keeps your data on your own device.",
  alternates: { canonical: "/privacy/" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="wrap">
      <Breadcrumbs trail={[{ name: "Privacy", href: "/privacy/" }]} />
      <h1 className="text-3xl font-black sm:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated {rates.meta.lastVerifiedHuman}</p>

      <div className="prose-body mt-6 max-w-prose65">
        <h2>The short version</h2>
        <p>
          We do not have an account system, we do not run a database of visitors, and the mileage log never sends your
          trips anywhere. Everything you type into the tools stays in your browser.
        </p>

        <h2>What the mileage log stores</h2>
        <p>
          The log writes your trips to your browser&apos;s <strong>local storage</strong> under the key{" "}
          <code>mileagerate2027.log.v1</code>. That data is on your device and readable by this site when you open it in
          the same browser. We cannot see it. Clearing your browser data deletes it — export the CSV if you want a copy.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Email address</strong>, only if you choose to submit it to the rate alert form, and only once our
            list provider is connected. It is used to send one notification when the IRS publishes a new rate. There is
            an unsubscribe link in every message.
          </li>
          <li>
            <strong>Standard server logs</strong> at our hosting provider — IP address, user agent, requested page — kept
            for security and abuse prevention.
          </li>
          <li>
            <strong>Aggregate analytics</strong>, if enabled, to see which pages people use. No cross-site tracking
            profiles are built or sold.
          </li>
        </ul>

        <h2>Advertising</h2>
        <p>
          The site reserves advertising space and may serve ads through a third-party network. Ad networks set their own
          cookies and have their own policies; where required by law, a consent banner will collect your choice before
          any non-essential cookie is set. We do not sell personal information.
        </p>

        <h2>Search engines and social platforms</h2>
        <p>
          Pages link to IRS.gov and may embed share links. Those sites see your request when you click, under their own
          privacy policies.
        </p>

        <h2>Children</h2>
        <p>The site is aimed at adults filing taxes and is not directed at children under 13.</p>

        <h2>Your choices</h2>
        <p>
          You can clear the log at any time with the &ldquo;Clear the whole log&rdquo; button, and you can unsubscribe from
          the alert list from any message. For a deletion request covering an email address you submitted, write to{" "}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>

        <h2>Changes</h2>
        <p>
          If this policy changes materially, the date above changes with it. This page is general information, not legal
          advice.
        </p>
      </div>
    </div>
  );
}
