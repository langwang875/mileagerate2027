export const SITE = {
  name: "MileageRate2027",
  shortName: "MileageRate2027",
  // Change this one value (or set NEXT_PUBLIC_SITE_URL at build time) when the final domain is live.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://mileagerate2027.com").replace(/\/$/, ""),
  description:
    "IRS standard mileage rates for 2027, the rate in effect today, free mileage deduction calculators, and a no-login mileage log. Verified against IRS.gov.",
  locale: "en_US",
  twitter: "@mileagerate2027",
  contactEmail: "hello@mileagerate2027.com",
} as const;

export type NavItem = { href: string; label: string };

export const NAV: NavItem[] = [
  { href: "/", label: "2027 Rate" },
  { href: "/mileage-deduction-calculator/", label: "Calculator" },
  { href: "/mileage-log/", label: "Mileage Log" },
  { href: "/mileage-rate-history/", label: "Rate History" },
  { href: "/mileage-reimbursement-calculator/", label: "Reimbursement" },
];

export const FOOTER_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Rates",
    items: [
      { href: "/irs-mileage-rate-2027/", label: "IRS mileage rate 2027" },
      { href: "/mileage-rate-history/", label: "Mileage rate history 2011–2026" },
      { href: "/standard-mileage-vs-actual-expense-method/", label: "Standard vs actual expense" },
    ],
  },
  {
    title: "Tools",
    items: [
      { href: "/mileage-deduction-calculator/", label: "Mileage deduction calculator" },
      { href: "/mileage-reimbursement-calculator/", label: "Reimbursement calculator" },
      { href: "/mileage-log/", label: "Free mileage log" },
    ],
  },
  {
    title: "By situation",
    items: [
      { href: "/uber-driver-mileage-deduction-2027/", label: "Uber driver deduction" },
      { href: "/doordash-mileage-deduction/", label: "DoorDash mileage deduction" },
      { href: "/schedule-c-mileage-deduction/", label: "Schedule C mileage" },
      { href: "/medical-mileage-deduction-2026/", label: "Medical mileage deduction" },
      { href: "/moving-mileage-deduction/", label: "Moving mileage deduction" },
    ],
  },
  {
    title: "Site",
    items: [
      { href: "/about/", label: "About & data sources" },
      { href: "/privacy/", label: "Privacy" },
    ],
  },
];
