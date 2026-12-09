import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">404</p>
      <h1 className="mt-2 text-3xl font-black sm:text-4xl">That page is not on the map</h1>
      <p className="mx-auto mt-3 max-w-xl text-lg text-slate-600">
        The mileage rate pages move when the IRS publishes, so a link can go stale. Start from the current rate.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Current IRS mileage rate
        </Link>
        <Link href="/mileage-deduction-calculator/" className="btn-ghost">
          Deduction calculator
        </Link>
      </div>
    </div>
  );
}
