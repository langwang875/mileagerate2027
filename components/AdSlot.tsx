import { rates } from "@/lib/rates";

/**
 * Reserved advertisement space. It renders an honestly empty, clearly marked
 * container (no fake ads, no layout shift) until a network is wired up in
 * components/AdSlot.tsx.
 */
export function AdSlot({ slot, className = "" }: { slot: string; className?: string }) {
  return (
    <aside
      aria-label="Advertisement space"
      data-ad-slot={slot}
      className={`no-print flex min-h-[100px] items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 ${className}`}
    >
      <span className="px-4 text-center text-[11px] uppercase tracking-wide text-slate-600">
        Advertisement space · {slot}
      </span>
    </aside>
  );
}

export function SourceNote({ updated }: { updated?: string }) {
  return (
    <div className="no-print mt-10 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
      <p>
        <strong className="text-slate-800">Data check.</strong> All rates on this page were copied
        from the IRS standard mileage rates table and verified on{" "}
        <time dateTime={rates.meta.lastVerified}>{rates.meta.lastVerifiedHuman}</time>. The IRS page
        was last reviewed {rates.meta.sourceLastReviewed}.
      </p>
      <p className="mt-2">
        Sources:{" "}
        <a className="font-medium text-brand-700 underline" href={rates.meta.sourceUrl} target="_blank" rel="noopener nofollow">
          IRS standard mileage rates
        </a>{" "}
        ·{" "}
        <a
          className="font-medium text-brand-700 underline"
          href="https://www.irs.gov/publications/p463"
          target="_blank"
          rel="noopener nofollow"
        >
          Publication 463
        </a>
        . This page is general information, not tax advice — confirm your situation with a licensed
        preparer.
      </p>
      {updated ? <p className="mt-2 text-slate-500">Page updated {updated}.</p> : null}
    </div>
  );
}
