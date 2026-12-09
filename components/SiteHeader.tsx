import Link from "next/link";
import { NAV } from "@/lib/site";

/**
 * Server-rendered header. The mobile menu is a native <details> element so the
 * navigation works with JavaScript disabled and the shared layout ships no
 * client component at all.
 */
export default function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-sm font-black text-white"
          >
            27
          </span>
          <span className="text-[17px] font-bold tracking-tight text-ink">
            MileageRate<span className="text-brand-600">2027</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-brand-50 hover:text-brand-800"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/mileage-deduction-calculator/" className="btn-primary ml-2 !px-4 !py-2 text-sm">
            Calculate my deduction
          </Link>
        </nav>

        <details className="relative lg:hidden">
          <summary
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-300 [&::-webkit-details-marker]:hidden"
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 top-12 z-50 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-card"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-brand-50"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/mileage-deduction-calculator/" className="btn-primary mt-2 w-full">
              Calculate my deduction
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
