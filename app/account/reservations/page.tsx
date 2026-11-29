import { auth } from "@/app/_lib/auth";
import { getBookings } from "@/app/_lib/data-service";
import { formatCount, formatPrice, todayIso } from "@/app/_lib/format";
import { DeleteReservation } from "@/app/_components/DeleteReservation";
import Spinner from "@/app/_components/Spinner";
import { format, parseISO } from "date-fns";
import Image from "next/image";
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
      <h1 className="mb-7 text-2xl font-semibold text-amber-400">
        My reservations
      </h1>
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
      <div className="rounded-md border border-slate-800 p-8 text-center">
        <p className="mb-4 text-lg text-slate-300">
          You don&apos;t have any reservations yet.
        </p>
        <Link
          href="/cabins"
          className="font-semibold text-amber-400 transition-colors hover:text-amber-300"
        >
          Explore our cabins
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
            className="flex flex-col gap-5 rounded-md border border-slate-800 p-5 sm:flex-row sm:items-center"
          >
            {cabin?.image ? (
              <Image
                src={cabin.image}
                alt={cabin.name}
                width={180}
                height={120}
                className="h-28 w-full rounded-sm object-cover sm:w-44"
              />
            ) : (
              <div className="h-28 w-full rounded-sm bg-slate-900 sm:w-44" />
            )}

            <div className="flex-1 space-y-2">
              <h2 className="text-xl font-semibold">
                {cabin?.name ?? "Cabin reservation"}
              </h2>
              <p className="text-slate-300">
                {format(startDate, "MMM d, yyyy")} to{" "}
                {format(endDate, "MMM d, yyyy")}
              </p>
              <p className="text-sm text-slate-400">
                {formatCount(booking.numNights, "night")} -{" "}
                {formatCount(booking.numGuests, "guest")}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 sm:flex-col sm:items-end">
              <p className="text-lg font-semibold">
                {formatPrice(booking.totalPrice)}
              </p>
              {isFutureBooking && (
                <div className="flex items-center gap-3">
                  <Link
                    href={`/account/reservations/edit/${booking.id}`}
                    className="rounded-sm border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-400 hover:text-amber-400"
                  >
                    Edit
                  </Link>
                  <DeleteReservation bookingId={booking.id} />
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
