import { auth } from "@/app/_lib/auth";
import { getBooking, getCabin, getSettings } from "@/app/_lib/data-service";
import { todayIso } from "@/app/_lib/format";
import EditReservationForm from "@/app/_components/EditReservationForm";
import Spinner from "@/app/_components/Spinner";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ bookingId: string }>;
};

export const metadata: Metadata = {
  title: "Edit reservation",
};

export default function Page({ params }: Props) {
  return (
    <div className="max-w-2xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">Your stay</p>
      <h1 className="mb-7 font-editorial text-4xl text-[var(--color-forest)] sm:text-5xl">
        Edit reservation
      </h1>

      <Suspense fallback={<Spinner />}>
        <EditReservationSection params={params} />
      </Suspense>
    </div>
  );
}

async function EditReservationSection({ params }: Props) {
  const { bookingId } = await params;
  const numericId = Number(bookingId);

  if (!Number.isSafeInteger(numericId) || numericId <= 0) {
    notFound();
  }

  const session = await auth();
  const guestId = session?.user?.guestId;

  if (!guestId) {
    redirect("/login");
  }

  const booking = await getBooking(numericId);

  if (booking.guestId !== guestId) {
    notFound();
  }

  if (booking.startDate.slice(0, 10) <= todayIso()) {
    redirect("/account/reservations");
  }

  const [cabin, settings] = await Promise.all([
    getCabin(booking.cabinId),
    getSettings(),
  ]);

  return (
    <EditReservationForm
      bookingId={booking.id}
      numGuests={booking.numGuests}
      observations={booking.observations}
      maxCapacity={Math.min(cabin.maxCapacity, settings.maxGuestsPerBooking)}
    />
  );
}
