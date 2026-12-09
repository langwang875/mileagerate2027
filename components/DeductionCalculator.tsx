"use client";

import { useMemo, useState } from "react";
import { current, deduction, prior, taxSaved, usd, usd0 } from "@/lib/rates";

type Mode = "miles" | "odometer";

const num = (v: string) => {
  const n = Number.parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export default function DeductionCalculator() {
  const [mode, setMode] = useState<Mode>("miles");
  const [milesInput, setMilesInput] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [businessShare, setBusinessShare] = useState("100");
  const [bracket, setBracket] = useState("22");
  const [rateChoice, setRateChoice] = useState<"current" | "prior">("current");

  const cents = rateChoice === "current" ? current.business : prior.business;

  const businessMiles = useMemo(() => {
    if (mode === "miles") return Math.max(0, num(milesInput));
    const total = Math.max(0, num(end) - num(start));
    const share = Math.min(100, Math.max(0, num(businessShare) || 0));
    return total * (share / 100);
  }, [mode, milesInput, start, end, businessShare]);

  const totalOdometer = Math.max(0, num(end) - num(start));
  const deducted = deduction(businessMiles, cents);
  const saved = taxSaved(businessMiles, cents, Number(bracket));
  const perMile = businessMiles > 0 ? cents / 100 : 0;

  const odometerWarning =
    mode === "odometer" && num(end) > 0 && num(start) > 0 && num(end) < num(start);

  return (
    <div className="card p-5 sm:p-6">
      <div role="tablist" aria-label="How do you want to enter your miles?" className="mb-5 inline-flex rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "miles"}
          onClick={() => setMode("miles")}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
            mode === "miles" ? "bg-white text-ink shadow-sm" : "text-slate-600"
          }`}
        >
          Total business miles
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "odometer"}
          onClick={() => setMode("odometer")}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
            mode === "odometer" ? "bg-white text-ink shadow-sm" : "text-slate-600"
          }`}
        >
          Odometer readings
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {mode === "miles" ? (
          <div className="sm:col-span-2">
            <label className="label" htmlFor="miles">
              Business miles driven this year
            </label>
            <input
              id="miles"
              className="field"
              inputMode="decimal"
              placeholder="e.g. 12400"
              value={milesInput}
              onChange={(e) => setMilesInput(e.target.value)}
            />
          </div>
        ) : (
          <>
            <div>
              <label className="label" htmlFor="odo-start">
                Start odometer
              </label>
              <input id="odo-start" className="field" inputMode="decimal" placeholder="e.g. 42000" value={start} onChange={(e) => setStart(e.target.value)} />
            </div>
            <div>
              <label className="label" htmlFor="odo-end">
                End odometer
              </label>
              <input id="odo-end" className="field" inputMode="decimal" placeholder="e.g. 58900" value={end} onChange={(e) => setEnd(e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="share">
                Business use of the vehicle: <span className="font-normal text-slate-600">{businessShare || 0}%</span>
              </label>
              <input
                id="share"
                type="range"
                min={0}
                max={100}
                step={5}
                value={businessShare}
                onChange={(e) => setBusinessShare(e.target.value)}
                className="w-full accent-brand-600"
              />
              <p className="mt-1 text-xs text-slate-600">
                Total on the odometer this period: {totalOdometer.toLocaleString()} miles → {businessMiles.toLocaleString(undefined, { maximumFractionDigits: 0 })} business miles.
              </p>
              {odometerWarning ? (
                <p role="alert" className="mt-1 text-xs font-semibold text-red-600">
                  End odometer is lower than start odometer — check the numbers.
                </p>
              ) : null}
            </div>
          </>
        )}

        <div>
          <label className="label" htmlFor="bracket">
            Your marginal tax rate
          </label>
          <select id="bracket" className="field" value={bracket} onChange={(e) => setBracket(e.target.value)}>
            {["10", "12", "22", "24", "32", "35", "37"].map((b) => (
              <option key={b} value={b}>
                {b}%
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="rate">
            Rate to use
          </label>
          <select id="rate" className="field" value={rateChoice} onChange={(e) => setRateChoice(e.target.value as "current" | "prior")}>
            <option value="current">{current.business}¢ — {current.periodLabel}</option>
            <option value="prior">{prior.business}¢ — {prior.periodLabel}</option>
          </select>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-brand-50 p-5 ring-1 ring-brand-200" aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-800">Your mileage deduction</p>
        <p className="mt-1 text-4xl font-black tracking-tight text-brand-900 sm:text-5xl">{usd(deducted)}</p>
        <p className="mt-1 text-sm text-brand-800">
          {businessMiles.toLocaleString(undefined, { maximumFractionDigits: 0 })} business miles × {cents}¢
        </p>

        <div className="mt-4 grid gap-3 border-t border-brand-200 pt-4 text-sm sm:grid-cols-2">
          <div>
            <p className="text-slate-600">Estimated federal tax saved</p>
            <p className="text-xl font-bold text-brand-900">{usd(saved)}</p>
            <p className="text-xs text-slate-600">Deduction × your {bracket}% bracket. This is an estimate, not a refund figure.</p>
          </div>
          <div>
            <p className="text-slate-600">Deduction per mile</p>
            <p className="text-xl font-bold text-brand-900">{perMile ? `${(perMile * 100).toFixed(1)}¢` : "—"}</p>
            <p className="text-xs text-slate-600">
              At {cents}¢ vs {cents === current.business ? prior.business : current.business}¢ the difference on these miles is{" "}
              {usd(Math.abs(deduction(businessMiles, current.business) - deduction(businessMiles, prior.business)))}.
            </p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        A deduction reduces taxable income — it is not a dollar-for-dollar refund. {usd0(saved)} shows what you save in
        federal income tax at the bracket you picked, before self-employment-tax effects. If you are self-employed,
        also see the{" "}
        <a className="font-medium text-brand-700 underline" href="/schedule-c-mileage-deduction/">
          Schedule C walkthrough
        </a>
        .
      </p>

      <WorkedExamples cents={cents} />
    </div>
  );
}

function WorkedExamples({ cents }: { cents: number }) {
  const examples = [1000, 5000, 12500, 25000];
  return (
    <div className="mt-6">
      <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">Quick reference at {cents}¢/mile</h2>
      <div className="mt-2 overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Miles</th>
              <th scope="col" className="text-right">Deduction</th>
              <th scope="col" className="text-right">Tax saved at 22%</th>
              <th scope="col" className="text-right">Tax saved at 24%</th>
            </tr>
          </thead>
          <tbody>
            {examples.map((m) => (
              <tr key={m}>
                <th scope="row" className="!bg-white font-medium text-slate-800">{m.toLocaleString()}</th>
                <td className="text-right font-semibold text-ink">{usd(deduction(m, cents))}</td>
                <td className="text-right text-slate-600">{usd(taxSaved(m, cents, 22))}</td>
                <td className="text-right text-slate-600">{usd(taxSaved(m, cents, 24))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
