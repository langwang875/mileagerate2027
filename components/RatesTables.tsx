import { current, prior, rates } from "@/lib/rates";

export function CurrentRatesTable() {
  const rows = [
    { purpose: "Business (self-employed, gig work, rentals)", rate: current.business, prev: prior.business },
    { purpose: "Medical and moving (military only)", rate: current.medical, prev: prior.medical },
    { purpose: "Charitable service", rate: current.charity, prev: prior.charity },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="data-table">
        <caption className="sr-only">
          Standard mileage rates in effect for {current.periodLabel}
        </caption>
        <thead>
          <tr>
            <th scope="col">Purpose</th>
            <th scope="col" className="text-right">
              Rate in effect
            </th>
            <th scope="col" className="text-right">
              Prev. period
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.purpose}>
              <th scope="row" className="!bg-white font-medium text-slate-800">
                {r.purpose}
              </th>
              <td className="text-right font-bold text-ink">{r.rate}¢</td>
              <td className="text-right text-slate-500">{r.prev}¢</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 px-1 text-xs text-slate-500">
        Source: {current.announcementId} ·{" "}
        <a className="underline" href={rates.meta.sourceUrl} target="_blank" rel="noopener nofollow">
          IRS standard mileage rates
        </a>
      </p>
    </div>
  );
}

export function HistoryTable({ limit }: { limit?: number }) {
  const rows = typeof limit === "number" ? rates.history.slice(0, limit) : rates.history;

  return (
    <div className="overflow-x-auto">
      <table className="data-table">
        <caption className="sr-only">IRS standard mileage rates by period, oldest to newest</caption>
        <thead>
          <tr>
            <th scope="col">Period</th>
            <th scope="col" className="text-right">
              Business
            </th>
            <th scope="col" className="text-right">
              Charity
            </th>
            <th scope="col" className="text-right">
              Medical / military
            </th>
            <th scope="col">IRS notice</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.period}>
              <th scope="row" className="!bg-white font-medium text-slate-800">
                {r.period}
              </th>
              <td className="text-right font-semibold text-ink">{r.business}¢</td>
              <td className="text-right text-slate-600">{r.charity}¢</td>
              <td className="text-right text-slate-600">{r.medicalMoving}¢</td>
              <td className="whitespace-nowrap font-mono text-xs text-slate-500">{r.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
