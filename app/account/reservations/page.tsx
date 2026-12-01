import { auth } from "@/app/_lib/auth";
import { getBookings } from "@/app/_lib/data-service";
import { formatCount, formatPrice, todayIso } from "@/app/_lib/format";
import { DeleteReservation } from "@/app/_components/DeleteReservation";
import Spinner from "@/app/_components/Spinner";
import { format, parseISO } from "date-fns";
import CabinPhoto from "@/app/_components/CabinPhoto";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My reservations",
};

export default function Page() {
  return (
    <div>
      <header className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">Your time away</p>
        <h1 className="font-editorial text-4xl text-[var(--color-forest)] sm:text-5xl">My reservations</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-ink)]/70">
          Your stay details and available reservation actions, all in one place.
        </p>
      </header>
      <Suspense fallback={<Spinner />}>
        <ReservationsList />
      </Suspense>
    </div>
  );
}

async function ReservationsList() {
  const session = await auth();
  const guestId = session?.user?.guestId;

  if (!guestId) {
    redirect("/login");
  }

  const bookings = await getBookings(guestId);

  if (bookings.length === 0) {
    return (
      <div className="rounded-[10px] border border-dashed border-[var(--color-sand)] bg-white px-6 py-14 text-center sm:px-10">
        <p className="font-editorial text-3xl text-[var(--color-forest)]">
          Your next pause is still ahead.
        </p>
        <p className="mx-auto mb-6 mt-3 max-w-md text-sm leading-6 text-[var(--color-stone)]">
          You don&apos;t have any reservations yet. Browse the cabins whenever you&apos;re ready.
        </p>
        <Link
          href="/cabins"
          className="inline-flex min-h-11 items-center rounded-[4px] bg-[var(--color-forest)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-olive)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-terracotta)]"
        >
          Explore cabins
        </Link>
      </div>
    );
  }

  const today = todayIso();

  return (
    <ul className="flex flex-col gap-5">
      {bookings.map((booking) => {
        const cabin = booking.cabins;
        const startDate = parseISO(booking.startDate);
        const endDate = parseISO(booking.endDate);
        const isFutureBooking = booking.startDate.slice(0, 10) > today;

        return (
          <li
            key={booking.id}
            className="overflow-hidden rounded-[10px] border border-[var(--color-sand)] bg-white shadow-[0_12px_32px_-28px_rgba(36,59,50,0.35)]"
          >
            <div className="grid gap-5 p-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center sm:p-5 lg:grid-cols-[12rem_minmax(0,1fr)_auto]">
              {cabin?.image ? (
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[6px] bg-[var(--color-ivory)]">
                  <CabinPhoto
                    src={cabin.image}
                    name={cabin.name}
                    sizes="(min-width: 64rem) 12rem, (min-width: 40rem) 11rem, calc(100vw - 3rem)"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div aria-hidden="true" className="aspect-[3/2] w-full rounded-[6px] bg-[var(--color-ivory)]" />
              )}

              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-olive)]">
                    Reservation {booking.id}
                  </p>
                  <span className="inline-flex items-center rounded-full border border-[var(--color-sand)] bg-[var(--color-ivory)] px-3 py-1 text-xs font-medium text-[var(--color-forest)]">
                    {booking.status}
                  </span>
                </div>
                <h2 className="font-editorial text-2xl leading-tight text-[var(--color-forest)] sm:text-3xl">
                  {cabin?.name ?? "Cabin reservation"}
                </h2>
                <p className="text-sm font-medium text-[var(--color-ink)]/80">
                  {format(startDate, "MMM d, yyyy")} – {format(endDate, "MMM d, yyyy")}
                </p>
                <p className="text-sm text-[var(--color-stone)]">
                  {formatCount(booking.numNights, "night")} · {formatCount(booking.numGuests, "guest")}
                </p>
              </div>

              <div className="flex items-end justify-between gap-4 border-t border-[var(--color-sand)] pt-4 sm:col-span-2 lg:col-span-1 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-stone)]">Reservation total</p>
                  <p className="mt-1 text-lg font-semibold text-[var(--color-forest)]">{formatPrice(booking.totalPrice)}</p>
                </div>
                {isFutureBooking && (
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/account/reservations/edit/${booking.id}`}
                      className="inline-flex min-h-10 items-center rounded-[4px] border border-[var(--color-sand)] px-4 py-2 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-terracotta)]"
                    >
                      Edit
                    </Link>
                    <DeleteReservation bookingId={booking.id} />
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
