"use client";

import { useMemo, useState } from "react";
import { current, usd } from "@/lib/rates";

type Purpose = "business" | "medical" | "moving" | "charity" | "custom";

const PURPOSES: { id: Purpose; label: string; rate: number; note: string }[] = [
  { id: "business", label: "Business / gig work", rate: current.business, note: `${current.business}¢ per mile` },
  { id: "medical", label: "Medical", rate: current.medical, note: `${current.medical}¢ per mile` },
  { id: "moving", label: "Moving (military)", rate: current.moving, note: `${current.moving}¢ per mile` },
  { id: "charity", label: "Charitable", rate: current.charity, note: `${current.charity}¢ per mile, fixed by statute` },
  { id: "custom", label: "Employer's own rate", rate: current.business, note: "Your contract rate" },
];

const num = (v: string) => {
  const n = Number.parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export default function ReimbursementCalculator() {
  const [purpose, setPurpose] = useState<Purpose>("business");
  const [milesInput, setMilesInput] = useState("");
  const [customRate, setCustomRate] = useState("65");

  const selected = PURPOSES.find((p) => p.id === purpose) ?? PURPOSES[0];
  const cents = purpose === "custom" ? num(customRate) : selected.rate;
  const miles = Math.max(0, num(milesInput));
  const total = (miles * cents) / 100;
  const irsBaseline = (miles * current.business) / 100;

  const comparison = useMemo(() => {
    if (miles === 0 || cents === 0) return null;
    const diff = total - irsBaseline;
    if (Math.abs(diff) < 0.5) return "on par with the IRS business rate";
    return diff > 0
      ? `${usd(diff)} above the IRS business rate`
      : `${usd(Math.abs(diff))} below the IRS business rate`;
  }, [miles, cents, total, irsBaseline]);

  return (
    <div className="card p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label" htmlFor="purpose">
            What is the mileage for?
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {PURPOSES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPurpose(p.id)}
                aria-pressed={purpose === p.id}
                className={`rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition ${
                  purpose === p.id
                    ? "border-brand-500 bg-brand-50 text-brand-900 ring-1 ring-brand-300"
                    : "border-slate-300 bg-white text-slate-700 hover:border-brand-300"
                }`}
              >
                {p.label}
                <span className="mt-0.5 block text-[11px] font-normal text-slate-500">{p.note}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="label" htmlFor="reimb-miles">
            Miles
          </label>
          <input id="reimb-miles" className="field" inputMode="decimal" placeholder="e.g. 240" value={milesInput} onChange={(e) => setMilesInput(e.target.value)} />
        </div>

        {purpose === "custom" ? (
          <div>
            <label className="label" htmlFor="custom-rate">
              Employer rate, cents per mile
            </label>
            <input id="custom-rate" className="field" inputMode="decimal" value={customRate} onChange={(e) => setCustomRate(e.target.value)} />
          </div>
        ) : (
          <div className="flex items-end">
            <p className="text-sm text-slate-600">
              Using the IRS rate for {selected.label.toLowerCase()}: <strong>{+cents.toFixed(2)}¢</strong>
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 rounded-2xl bg-brand-50 p-5 ring-1 ring-brand-200" aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-800">Reimbursement owed</p>
        <p className="mt-1 text-4xl font-black tracking-tight text-brand-900 sm:text-5xl">{usd(total)}</p>
        <p className="mt-1 text-sm text-brand-800">
          {miles.toLocaleString(undefined, { maximumFractionDigits: 1 })} miles × {(+cents.toFixed(2))}¢
        </p>
        {comparison ? <p className="mt-2 text-sm text-brand-800">That is {comparison} of {usd(irsBaseline)}.</p> : null}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Employers may reimburse at any rate, but only payments at or below the IRS standard mileage rate are
        normally excluded from the employee&apos;s taxable wages — amounts above it can become taxable. Self-employed
        drivers use the same cents-per-mile figure as a deduction instead of a reimbursement.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[100, 500, 1000].map((m) => (
          <div key={m} className="rounded-xl border border-slate-200 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{m} miles</p>
            <p className="text-lg font-bold text-ink">{usd((m * current.business) / 100)}</p>
            <p className="text-[11px] text-slate-500">at the {current.business}¢ business rate</p>
          </div>
        ))}
      </div>
    </div>
  );
}
