import Link from "next/link";
import { FOOTER_GROUPS, SITE } from "@/lib/site";
import { rates } from "@/lib/rates";

export default function SiteFooter() {
  return (
    <footer className="no-print mt-16 border-t border-slate-200 bg-slate-50">
      <div className="wrap py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">{group.title}</h2>
              <ul className="mt-3 space-y-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link className="text-sm text-slate-700 hover:text-brand-700 hover:underline" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">
          <p>
            {SITE.name} is an independent reference site. Rates are verified against{" "}
            <a className="underline" href={rates.meta.sourceUrl} target="_blank" rel="noopener nofollow">
              IRS.gov
            </a>{" "}
            on {rates.meta.lastVerifiedHuman}. We are not affiliated with the IRS, Uber, DoorDash,
            Instacart, or any tax software company.
          </p>
          <p className="mt-2">
            Nothing here is tax, legal, or accounting advice. Figures are estimates for planning; your
            return depends on facts we cannot see.
          </p>
          <p className="mt-4 text-slate-500">
            © {new Date().getFullYear()} {SITE.name}. <Link className="underline" href="/privacy/">Privacy</Link>{" "}
            · <Link className="underline" href="/about/">About &amp; sources</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
