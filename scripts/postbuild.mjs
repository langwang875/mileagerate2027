#!/usr/bin/env node
/**
 * Post-build step for the static export:
 *   1. writes out/feed.xml (RSS) from the page list + rate config
 *   2. writes out/_headers (Cloudflare Pages cache + security headers)
 * Run automatically by `pnpm build`.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
if (!existsSync(out)) {
  console.error("out/ not found — run next build first");
  process.exit(1);
}

const rates = JSON.parse(readFileSync(join(root, "data", "rates.json"), "utf8"));
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://mileagerate2027.com";
const domain = SITE.replace(/\/$/, "");

const pages = [
  ["/", "IRS Mileage Rate 2027: status, current rate and free calculators"],
  ["/irs-mileage-rate-2027/", "IRS mileage rate 2027 — announcement tracker"],
  ["/mileage-deduction-calculator/", "Mileage deduction calculator"],
  ["/mileage-log/", "Free mileage log"],
  ["/mileage-rate-history/", "IRS mileage rate history 2011–2026"],
  ["/mileage-reimbursement-calculator/", "Mileage reimbursement calculator"],
  ["/uber-driver-mileage-deduction-2027/", "Uber driver mileage deduction 2027"],
  ["/doordash-mileage-deduction/", "DoorDash mileage deduction"],
  ["/schedule-c-mileage-deduction/", "Schedule C mileage deduction"],
  ["/standard-mileage-vs-actual-expense-method/", "Standard mileage vs actual expense method"],
  ["/medical-mileage-deduction-2026/", "Medical mileage deduction 2026"],
  ["/moving-mileage-deduction/", "Moving mileage deduction"],
];

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const pubDate = new Date(`${rates.meta.lastVerified}T12:00:00Z`).toUTCString();
const items = pages
  .map(
    ([path, title]) => `    <item>
      <title>${esc(title)}</title>
      <link>${domain}${path}</link>
      <guid isPermaLink="true">${domain}${path}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${esc(
        path === "/"
          ? `Business rate in effect: ${rates.current.business} cents per mile (${rates.current.periodLabel}). 2027 rate not yet published.`
          : title,
      )}</description>
    </item>`,
  )
  .join("\n");

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MileageRate2027 — IRS standard mileage rate updates</title>
    <link>${domain}/</link>
    <atom:link href="${domain}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Rate changes and new tools for IRS mileage deductions. Verified against IRS.gov on ${rates.meta.lastVerifiedHuman}.</description>
    <language>en-us</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
${items}
  </channel>
</rss>
`;

writeFileSync(join(out, "feed.xml"), feed, "utf8");

const headers = `# Cloudflare Pages headers
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/og/*
  Cache-Control: public, max-age=604800

/*.html
  Cache-Control: public, max-age=0, must-revalidate
`;
writeFileSync(join(out, "_headers"), headers, "utf8");

console.log(`postbuild: wrote out/feed.xml (${pages.length} items) and out/_headers for ${domain}`);
