import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reservation confirmed",
};

export default function ThankYouPage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-5 py-16 sm:px-8">
      <section className="w-full max-w-2xl rounded-[1.5rem] border border-[var(--color-sand)] bg-white px-6 py-12 text-center shadow-[0_24px_70px_-55px_rgba(36,59,50,0.5)] sm:px-12 sm:py-16">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-olive)]">
          The Wild Oasis
        </p>
        <h1 className="font-editorial text-4xl leading-tight text-[var(--color-forest)] sm:text-5xl">
          Thank you for your reservation.
        </h1>
        <p className="mx-auto mb-8 mt-5 max-w-lg text-base leading-7 text-[var(--color-ink)]/70">
          Your booking has been received. We look forward to welcoming you.
        </p>
        <Link
          href="/account/reservations"
          className="inline-flex min-h-11 items-center rounded-full bg-[var(--color-forest)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-olive)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-terracotta)]"
        >
          Manage your reservations <span aria-hidden="true" className="ml-2">→</span>
        </Link>
      </section>
    </main>
  );
}
