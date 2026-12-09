import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Breadcrumbs({ trail }: { trail: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className="no-print py-3 text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {all.map((item, i) => (
          <li key={item.href} className="flex items-center gap-x-1.5">
            {i > 0 ? <span aria-hidden>/</span> : null}
            {i === all.length - 1 ? (
              <span aria-current="page" className="text-slate-700">
                {item.name}
              </span>
            ) : (
              <Link className="hover:text-brand-700 hover:underline" href={item.href}>
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function breadcrumbSchema(trail: { name: string; href: string }[]) {
  const all = [{ name: "Home", href: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.href}`,
    })),
  };
}
