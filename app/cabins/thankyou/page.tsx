import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reservation confirmed",
};

export default function ThankYouPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16 text-center">
      <h1 className="mb-4 text-3xl font-semibold text-amber-400">
        Thank you for your reservation!
      </h1>
      <p className="mb-8 text-slate-300">
        Your booking has been received. We look forward to welcoming you.
      </p>
      <Link
        href="/account/reservations"
        className="text-amber-400 underline-offset-4 hover:underline"
      >
        Manage your reservations →
      </Link>
    </main>
  );
}
