import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { current, isPublished2027, rates } from "@/lib/rates";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: isPublished2027
      ? `IRS Mileage Rate 2027: ${current.business}¢ per Mile (Official)`
      : "IRS Mileage Rate 2027: Not Published Yet — Current Rate 76¢/Mile",
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/", types: { "application/rss+xml": `${SITE.url}/feed.xml` } },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
    title: "IRS Mileage Rate 2027 — status, current rate, and free calculators",
    description: SITE.description,
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "MileageRate2027 — IRS standard mileage rates" }],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE.twitter,
    creator: SITE.twitter,
    images: ["/og/home.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  category: "finance",
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#226a55",
  width: "device-width",
  initialScale: 1,
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg`, width: 512, height: 512 },
      description:
        "Independent reference site tracking the IRS standard mileage rate, with free mileage deduction calculators and a private mileage log.",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <JsonLd data={siteSchema} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Dataset",
            name: "IRS standard mileage rates 2011–2026",
            description:
              "Cents-per-mile rates for business, charitable, medical and moving use, transcribed from the IRS standard mileage rates table.",
            url: `${SITE.url}/mileage-rate-history/`,
            creator: { "@id": `${SITE.url}/#organization` },
            isAccessibleForFree: true,
            license: "https://www.irs.gov/tax-professionals/standard-mileage-rates",
            temporalCoverage: "2011/2026",
            variableMeasured: ["Business cents per mile", "Charitable cents per mile", "Medical cents per mile"],
            sourceOrganization: { "@type": "GovernmentOrganization", name: "Internal Revenue Service", url: "https://www.irs.gov" },
            dateModified: rates.meta.lastVerified,
          }}
        />
      </body>
    </html>
  );
}
