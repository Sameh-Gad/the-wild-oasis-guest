"use client";

import { createReservationAction } from "@/app/_lib/actions";
import { differenceInCalendarDays, format } from "date-fns";
import Image from "next/image";
import { useActionState } from "react";
import type { CabinDetails } from "../_lib/data-service";
import { formatCount } from "../_lib/format";
import { isAlreadyBooked } from "../_lib/reservation-utils";
import { useReservation } from "./ReservationContext";
import SubmitButton from "./SubmitButton";

type Props = {
  cabin: CabinDetails;
  bookedDates: Date[];
  maxGuestsPerBooking: number;
  user: {
    name?: string | null;
    image?: string | null;
  };
};

export function ReservationForm({
  cabin,
  bookedDates,
  maxGuestsPerBooking,
  user,
}: Props) {
  const { range} = useReservation();
  const bookingData = {
    cabinId: cabin.id,
    startDate: range?.from ? format(range.from, "yyyy-MM-dd") : "",
    endDate: range?.to ? format(range.to, "yyyy-MM-dd") : "",
  };

  const boundCreateReservationAction = createReservationAction.bind(
    null,
    bookingData,
  );

  const [state, formAction] = useActionState(
    async (
      _previousState: { error?: string; success?: boolean },
      formData: FormData,
    ) => {
      return boundCreateReservationAction(formData);
    },
    {},
  );
  const guestLimit = Math.min(cabin.maxCapacity, maxGuestsPerBooking);
  const numNights =
    range?.from && range.to
      ? differenceInCalendarDays(range.to, range.from)
      : 0;
  const hasValidRange =
    range?.from !== undefined &&
    range?.to !== undefined &&
    numNights > 0 &&
    !isAlreadyBooked(range, bookedDates);

  return (
    <form action={formAction} className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-3 border-b border-[var(--color-sand)] pb-4 text-sm text-[var(--color-ink)]/75">
        {user.image && (
          <Image
            src={user.image}
            alt=""
            width={32}
            height={32}
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full object-cover"
          />
        )}
        <span>{user.name || "Guest"}</span>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="numGuests" className="font-medium">
          How many guests?
        </label>
        <select
          name="numGuests"
          id="numGuests"
          required
          defaultValue=""
          className="min-h-12 rounded-[6px] border border-[var(--color-sand)] bg-white px-4 py-3 text-[var(--color-ink)]"
        >
          <option value="" disabled>
            Select number of guests...
          </option>
          {Array.from({ length: guestLimit }, (_, i) => i + 1).map(
            (num) => (
              <option key={num} value={num}>
                {formatCount(num, "guest")}
              </option>
            ),
          )}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="observations" className="font-medium">
          Anything else we should know?
        </label>
        <textarea
          name="observations"
          id="observations"
          rows={4}
          maxLength={1000}
          placeholder="Any pets, allergies, special requirements, etc.?"
          className="resize-y rounded-[6px] border border-[var(--color-sand)] bg-white px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-stone)]"
        />
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-sand)] pt-5">
        {hasValidRange && range?.from && range.to ? (
          <>
            <p className="text-sm text-[var(--color-ink)]/70">
              {format(range.from, "MMM d, yyyy")} -{" "}
              {format(range.to, "MMM d, yyyy")} - {formatCount(numNights, "night")}
            </p>
            <SubmitButton pendingLabel="Reserving...">
              Reserve now
            </SubmitButton>
          </>
        ) : (
          <p className="text-sm text-[var(--color-stone)]">Start by selecting dates</p>
        )}
      </div>

      {state.error && (
        <p role="alert" className="rounded-[6px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.error}
        </p>
      )}
    </form>
  );
}
