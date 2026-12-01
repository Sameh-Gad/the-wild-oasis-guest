"use client";

import Link from "next/link";
import { useActionState } from "react";
import { updateReservationAction } from "@/app/_lib/actions";
import { formatCount } from "@/app/_lib/format";
import SubmitButton from "@/app/_components/SubmitButton";

type Props = {
  bookingId: number;
  numGuests: number;
  observations: string | null;
  maxCapacity: number;
};

export default function EditReservationForm({
  bookingId,
  numGuests,
  observations,
  maxCapacity,
}: Props) {
  const [state, formAction] = useActionState(updateReservationAction, {});

  return (
    <form
      action={formAction}
      className="flex flex-col gap-6 rounded-[10px] border border-[var(--color-sand)] bg-white p-5 shadow-[0_12px_32px_-28px_rgba(36,59,50,0.35)] sm:p-8"
    >
      <input type="hidden" name="bookingId" value={bookingId} />

      <div className="flex flex-col gap-2">
        <label htmlFor="numGuests" className="font-medium">
          Number of guests
        </label>
        <select
          name="numGuests"
          id="numGuests"
          defaultValue={numGuests}
          required
          className="min-h-12 rounded-[6px] border border-[var(--color-sand)] bg-[var(--color-ivory)] px-4 py-3 text-[var(--color-ink)]"
        >
          {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((num) => (
            <option key={num} value={num}>
              {formatCount(num, "guest")}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="observations" className="font-medium">
          Additional requests
        </label>
        <textarea
          name="observations"
          id="observations"
          rows={5}
          maxLength={1000}
          defaultValue={observations ?? ""}
          placeholder="Any pets, allergies, special requirements, etc.?"
          className="resize-y rounded-[6px] border border-[var(--color-sand)] bg-[var(--color-ivory)] px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-stone)]"
        />
      </div>

      {state.error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.error}
        </p>
      )}

      <div className="flex items-center justify-between gap-4">
        <Link
          href="/account/reservations"
          className="text-slate-300 transition-colors hover:text-amber-400"
        >
          Cancel
        </Link>
        <SubmitButton pendingLabel="Updating...">
          Update reservation
        </SubmitButton>
      </div>
    </form>
  );
}
