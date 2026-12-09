import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { rates } from "@/lib/rates";

export const dynamic = "force-static";

const pages: { path: string; priority: number; freq: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, freq: "daily" },
  { path: "/irs-mileage-rate-2027/", priority: 0.95, freq: "daily" },
  { path: "/mileage-deduction-calculator/", priority: 0.9, freq: "weekly" },
  { path: "/mileage-log/", priority: 0.9, freq: "weekly" },
  { path: "/mileage-rate-history/", priority: 0.85, freq: "monthly" },
  { path: "/mileage-reimbursement-calculator/", priority: 0.8, freq: "weekly" },
  { path: "/uber-driver-mileage-deduction-2027/", priority: 0.8, freq: "monthly" },
  { path: "/doordash-mileage-deduction/", priority: 0.8, freq: "monthly" },
  { path: "/schedule-c-mileage-deduction/", priority: 0.8, freq: "monthly" },
  { path: "/standard-mileage-vs-actual-expense-method/", priority: 0.75, freq: "monthly" },
  { path: "/medical-mileage-deduction-2026/", priority: 0.7, freq: "monthly" },
  { path: "/moving-mileage-deduction/", priority: 0.7, freq: "monthly" },
  { path: "/about/", priority: 0.4, freq: "monthly" },
  { path: "/privacy/", priority: 0.3, freq: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(rates.meta.lastVerified);
  return pages.map((p) => ({
    url: `${SITE.url}${p.path}`,
    lastModified,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
