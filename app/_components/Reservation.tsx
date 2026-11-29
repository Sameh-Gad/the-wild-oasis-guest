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
      <div className="grid min-h-[400px] border border-slate-800 lg:grid-cols-2">
        <div className="border-b border-slate-800 p-6 lg:border-b-0 lg:border-r">
          <DateSelector
            bookedDates={bookedDates}
            cabin={cabin}
            settings={settings}
          />
        </div>
        <div className="p-6">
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
    <div className="flex h-full items-center justify-center text-center text-lg text-slate-300">
      <p>
        Welcome! Please{" "}
        <Link
          href="/login"
          className="font-semibold text-amber-400 transition-colors hover:text-amber-300"
        >
          login
        </Link>{" "}
        to reserve this cabin.
      </p>
    </div>
  );
}
