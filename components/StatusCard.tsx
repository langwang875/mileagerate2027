import Link from "next/link";
import { cpl, current, isPublished2027, prior, rates } from "@/lib/rates";

/**
 * The above-the-fold answer block. Everything here follows data/rates.json:
 * when the 2027 number is published, status, headline and rates change with no
 * code edits.
 */
export default function StatusCard() {
  const published = isPublished2027;

  return (
    <section
      aria-labelledby="status-heading"
      className={`card overflow-hidden ${published ? "" : "border-amber-300"}`}
    >
      <div className={`px-5 py-3 text-sm font-semibold text-white sm:px-6 ${published ? "bg-brand-700" : "bg-amber-800"}`}>
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-white/90" />
          {published ? (
            <>2027 rate is published — {cpl(current.business)} per business mile</>
          ) : (
            <>2027 rate is not published yet — as of {rates.year2027.asOfHuman}</>
          )}
        </span>
      </div>

      <div className="px-5 py-6 sm:px-6 sm:py-7">
        <div className="grid gap-6 sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div>
            <h2 id="status-heading" className="text-lg font-bold text-slate-500">
              {published ? "IRS standard mileage rate for 2027" : "The rate you can use right now"}
            </h2>
            <p className="mt-1 flex items-baseline gap-2">
              <span className="text-5xl font-black tracking-tight text-ink sm:text-6xl">
                {current.business}
              </span>
              <span className="text-xl font-bold text-ink">¢</span>
              <span className="text-base font-medium text-slate-600">per business mile</span>
            </p>
            <p className="mt-1 text-sm font-medium text-slate-500">{current.periodLabel}</p>

            {published ? (
              <p className="mt-3 text-[17px] leading-relaxed text-slate-700">
                The IRS announced the 2027 rate in <strong>{rates.year2027.announcementId}</strong>. It applies
                to business miles driven from {current.periodLabel}.
              </p>
            ) : (
              <p className="mt-3 text-[17px] leading-relaxed text-slate-700">
                The IRS has not announced a 2027 standard mileage rate. Until the announcement — typically in{" "}
                <strong>{rates.year2027.expectedWindow}</strong> — this {cpl(current.business)} figure is the
                one to use for business miles driven in{" "}
                <strong>{current.periodLabel}</strong>.
              </p>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-2">
            <RateTile label="Business" value={current.business} highlight />
            <RateTile label="Medical" value={current.medical} />
            <RateTile label="Moving (military)" value={current.moving} />
            <RateTile label="Charity" value={current.charity} note="Fixed by statute" />
          </dl>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/mileage-deduction-calculator/" className="btn-primary w-full sm:w-auto">
            Calculate my 2026 deduction
          </Link>
          <Link href="/mileage-log/" className="btn-ghost w-full sm:w-auto">
            Start a free mileage log
          </Link>
        </div>

        {!published ? (
          <p className="mt-4 text-sm text-slate-500">
            Previous period ({prior.periodLabel}): {cpl(prior.business)} business ·{" "}
            {cpl(prior.medical)} medical. We update this page within minutes of the IRS announcement.
          </p>
        ) : null}
      </div>
    </section>
  );
}

function RateTile({
  label,
  value,
  highlight = false,
  note,
}: {
  label: string;
  value: number;
  highlight?: boolean;
  note?: string;
}) {
  return (
    <div
      className={`rounded-xl border p-3 ${
        highlight ? "border-brand-300 bg-brand-50" : "border-slate-200 bg-slate-50"
      }`}
    >
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</dt>
      <dd className={`mt-0.5 text-2xl font-bold ${highlight ? "text-brand-800" : "text-ink"}`}>
        {value}¢
      </dd>
      {note ? <dd className="text-[11px] text-slate-500">{note}</dd> : null}
    </div>
  );
}
