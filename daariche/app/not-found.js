import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-obsidian px-5 py-36 text-center">
      <div className="arch-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-champagne">Error 404</p>
        <h1 className="mt-4 font-serif text-5xl font-semibold text-ivory sm:text-6xl">
          This space could not be found.
        </h1>
        <p className="mt-4 text-base text-stone">
          The page you are looking for may have been moved or archived.
        </p>
        <Link
          href="/"
          className="btn-luxury mt-10 inline-flex min-h-[48px] items-center rounded-md bg-champagne px-7 text-sm font-semibold text-obsidian transition-colors hover:bg-champagne-light"
        >
          Return to Studio →
        </Link>
      </div>
    </section>
  );
}
