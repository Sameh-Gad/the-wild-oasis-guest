import { auth } from "@/app/_lib/auth";
import { connection } from "next/server";
import Link from "next/link";
import {
  getBookedDatesByCabinId,
  getSettings,
  type CabinDetails,
} from "../_lib/data-service";
import { DateSelector } from "./DateSelector";
import { ReservationProvider } from "./ReservationContext";
import { ReservationForm } from "./ReservationForm";

type Props = {
  cabin: CabinDetails;
};

export async function Reservation({ cabin }: Props) {
  await connection();

  const [settings, bookedDates, session] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(cabin.id),
    auth(),
  ]);

  return (
    <ReservationProvider key={cabin.id}>
      <div className="overflow-hidden rounded-[1.5rem] border border-[var(--color-sand)] bg-white shadow-[0_24px_70px_-52px_rgba(36,59,50,0.55)]">
        <div className="p-4 sm:p-5">
          <DateSelector
            bookedDates={bookedDates}
            cabin={cabin}
            settings={settings}
          />
        </div>
        <div className="border-t border-[var(--color-sand)] bg-[var(--color-ivory)] p-4 sm:p-5">
          {session?.user ? (
            <ReservationForm
              bookedDates={bookedDates}
              cabin={cabin}
              maxGuestsPerBooking={settings.maxGuestsPerBooking}
              user={session.user}
            />
          ) : (
            <LoginMessage />
          )}
        </div>
      </div>
    </ReservationProvider>
  );
}

function LoginMessage() {
  return (
    <div className="flex min-h-32 items-center justify-center text-center text-sm leading-6 text-[var(--color-ink)]/75">
      <p>
        Sign in to continue with your reservation. Please{" "}
        <Link
          href="/login"
          className="font-semibold text-[var(--color-forest)] underline decoration-[var(--color-terracotta)] decoration-2 underline-offset-4 hover:text-[var(--color-olive)]"
        >
          log in
        </Link>
        .
      </p>
    </div>
  );
}
