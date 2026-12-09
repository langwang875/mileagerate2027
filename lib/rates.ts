import raw from "@/data/rates.json";

export type HistoryRow = {
  period: string;
  business: number;
  charity: number;
  medicalMoving: number;
  source: string;
};

export type Rates = typeof raw;

export const rates: Rates = raw;

export const cpl = (cents: number) => `${cents}\u00a2`;
export const perMile = (cents: number) => `${cents}\u00a2 per mile`;
export const miles = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: 0 });
export const usd = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });
export const usd0 = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

/** Deduction in dollars for a mileage amount at a cents-per-mile rate. */
export function deduction(milesDriven: number, cents: number): number {
  return (Math.max(0, milesDriven) * cents) / 100;
}

export function taxSaved(milesDriven: number, cents: number, bracket: number) {
  return deduction(milesDriven, cents) * (bracket / 100);
}

export const isPublished2027 = rates.year2027.status === "published";

/** The rate a reader can actually use today. */
export const current = rates.current;
export const prior = rates.prior;

export const headline2027 = isPublished2027
  ? `The IRS 2027 mileage rate is ${cpl(current.business)} per business mile.`
  : `The IRS has not published a 2027 mileage rate yet. Until it does, ${cpl(
      current.business,
    )} per business mile is the rate in effect.`;

export const statusLine = isPublished2027
  ? `2027 rate published: ${cpl(current.business)} per business mile (${current.periodLabel}).`
  : `2027 rate: not published as of ${rates.year2027.asOfHuman}. The rate in effect is ${cpl(
      current.business,
    )}/mile (${current.periodLabel}).`;

export const verifiedLine = `Rates verified against IRS.gov on ${rates.meta.lastVerifiedHuman}.`;
