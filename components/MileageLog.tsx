"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { current, usd } from "@/lib/rates";

type Purpose = "business" | "medical" | "moving" | "charity";

type Trip = {
  id: string;
  date: string;
  route: string;
  purpose: Purpose;
  miles: number;
};

const KEY = "mileagerate2027.log.v1";

const RATES: Record<Purpose, number> = {
  business: current.business,
  medical: current.medical,
  moving: current.moving,
  charity: current.charity,
};

const LABELS: Record<Purpose, string> = {
  business: "Business",
  medical: "Medical",
  moving: "Moving (military)",
  charity: "Charity",
};

const today = () => new Date().toISOString().slice(0, 10);

const num = (v: string) => {
  const n = Number.parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export default function MileageLog() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [date, setDate] = useState(today());
  const [route, setRoute] = useState("");
  const [purpose, setPurpose] = useState<Purpose>("business");
  const [miles, setMiles] = useState("");
  const [status, setStatus] = useState("");
  const firstRender = useRef(true);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setTrips(parsed.filter((t) => t && typeof t.miles === "number"));
      }
    } catch {
      setStatus("Your browser blocked local storage, so trips will not be saved after you close this tab.");
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!loaded) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(trips));
    } catch {
      setStatus("Could not save locally — your browser storage may be full or blocked.");
    }
  }, [trips, loaded]);

  const totals = useMemo(() => {
    const byPurpose = (Object.keys(RATES) as Purpose[]).map((p) => {
      const m = trips.filter((t) => t.purpose === p).reduce((s, t) => s + t.miles, 0);
      return { purpose: p, miles: m, amount: (m * RATES[p]) / 100 };
    });
    const allMiles = trips.reduce((s, t) => s + t.miles, 0);
    const businessMiles = trips.filter((t) => t.purpose === "business").reduce((s, t) => s + t.miles, 0);
    return { byPurpose, allMiles, businessMiles, deduction: (businessMiles * current.business) / 100 };
  }, [trips]);

  function addTrip(e: React.FormEvent) {
    e.preventDefault();
    const m = num(miles);
    if (m <= 0) {
      setStatus("Enter miles greater than zero.");
      return;
    }
    const trip: Trip = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: date || today(),
      route: route.trim() || "—",
      purpose,
      miles: m,
    };
    setTrips((prev) => [trip, ...prev]);
    setMiles("");
    setRoute("");
    setStatus(`Added ${m} miles. Saved in this browser.`);
  }

  function removeTrip(id: string) {
    setTrips((prev) => prev.filter((t) => t.id !== id));
    setStatus("Trip removed.");
  }

  function clearAll() {
    if (!window.confirm("Delete every trip in this log? This cannot be undone.")) return;
    setTrips([]);
    setStatus("Log cleared.");
  }

  function downloadCsv() {
    const header = ["Date", "Route or description", "Purpose", "Miles", "Rate (cents/mile)", "Amount (USD)"];
    const lines = trips.map((t) => [
      t.date,
      `"${(t.route || "").replace(/"/g, '""')}"`,
      LABELS[t.purpose],
      t.miles.toFixed(1),
      RATES[t.purpose].toFixed(1),
      ((t.miles * RATES[t.purpose]) / 100).toFixed(2),
    ]);
    const totalsLine = ["", "", "TOTAL", totals.allMiles.toFixed(1), "", ((totals.businessMiles * current.business) / 100).toFixed(2)];
    const csv = [header.join(","), ...lines.map((l) => l.join(",")), totalsLine.join(",")].join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mileage-log-${today()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatus("CSV downloaded. It opens in Excel, Numbers and Google Sheets.");
  }

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-ink">Your mileage log</h2>
            <p className="text-sm text-slate-600">
              Saved in this browser only — no account, nothing uploaded.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={downloadCsv} disabled={trips.length === 0} className="btn-ghost !px-3 !py-2 text-sm disabled:opacity-40">
              Download CSV
            </button>
            <button type="button" onClick={() => window.print()} disabled={trips.length === 0} className="btn-ghost !px-3 !py-2 text-sm disabled:opacity-40">
              Print / save PDF
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={addTrip} className="border-b border-slate-200 px-5 py-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-[130px_1fr_150px_110px_auto] sm:items-end">
          <div>
            <label className="label" htmlFor="trip-date">
              Date
            </label>
            <input id="trip-date" type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="trip-route">
              Route or description
            </label>
            <input id="trip-route" className="field" placeholder="Home → client site" value={route} onChange={(e) => setRoute(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="trip-purpose">
              Purpose
            </label>
            <select id="trip-purpose" className="field" value={purpose} onChange={(e) => setPurpose(e.target.value as Purpose)}>
              {(Object.keys(LABELS) as Purpose[]).map((p) => (
                <option key={p} value={p}>
                  {LABELS[p]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="trip-miles">
              Miles
            </label>
            <input id="trip-miles" className="field" inputMode="decimal" placeholder="12.4" value={miles} onChange={(e) => setMiles(e.target.value)} />
          </div>
          <button type="submit" className="btn-primary !px-4 !py-2.5 text-sm">
            Add trip
          </button>
        </div>
        {status ? (
          <p role="status" className="mt-2 text-sm text-brand-800">
            {status}
          </p>
        ) : null}
      </form>

      <div className="px-5 py-4 sm:px-6">
        {trips.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 px-4 py-10 text-center">
            <p className="font-semibold text-slate-700">No trips yet.</p>
            <p className="mt-1 text-sm text-slate-500">
              Add your first trip above. Everything stays in this browser and exports to CSV whenever you need it.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Route</th>
                  <th scope="col">Purpose</th>
                  <th scope="col" className="text-right">Miles</th>
                  <th scope="col" className="text-right">Amount</th>
                  <th scope="col" className="no-print"><span className="sr-only">Remove</span></th>
                </tr>
              </thead>
              <tbody>
                {trips.map((t) => (
                  <tr key={t.id}>
                    <td className="whitespace-nowrap text-slate-600">{t.date}</td>
                    <td className="text-slate-800">{t.route}</td>
                    <td className="whitespace-nowrap text-slate-600">{LABELS[t.purpose]}</td>
                    <td className="text-right font-semibold">{t.miles.toLocaleString(undefined, { maximumFractionDigits: 1 })}</td>
                    <td className="text-right">{usd((t.miles * RATES[t.purpose]) / 100)}</td>
                    <td className="no-print text-right">
                      <button
                        type="button"
                        onClick={() => removeTrip(t.id)}
                        className="rounded-md px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total miles</p>
            <p className="text-2xl font-bold text-ink">{totals.allMiles.toLocaleString(undefined, { maximumFractionDigits: 1 })}</p>
          </div>
          <div className="rounded-xl bg-brand-50 p-4 ring-1 ring-brand-200">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-800">Business deduction</p>
            <p className="text-2xl font-bold text-brand-900">{usd(totals.deduction)}</p>
            <p className="text-[11px] text-brand-800">
              {totals.businessMiles.toLocaleString(undefined, { maximumFractionDigits: 1 })} mi × {current.business}¢
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Trips logged</p>
            <p className="text-2xl font-bold text-ink">{trips.length}</p>
          </div>
        </div>

        {trips.length > 0 ? (
          <div className="mt-4 overflow-x-auto print-block">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Purpose</th>
                  <th scope="col" className="text-right">Miles</th>
                  <th scope="col" className="text-right">Rate</th>
                  <th scope="col" className="text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {totals.byPurpose
                  .filter((r) => r.miles > 0)
                  .map((r) => (
                    <tr key={r.purpose}>
                      <th scope="row" className="!bg-white font-medium">{LABELS[r.purpose]}</th>
                      <td className="text-right">{r.miles.toLocaleString(undefined, { maximumFractionDigits: 1 })}</td>
                      <td className="text-right text-slate-600">{RATES[r.purpose]}¢</td>
                      <td className="text-right font-semibold">{usd(r.amount)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {trips.length > 0 ? (
          <div className="no-print mt-4 text-right">
            <button type="button" onClick={clearAll} className="text-sm font-semibold text-red-600 hover:underline">
              Clear the whole log
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
