"use client";

import { deleteReservationAction } from "@/app/_lib/actions";
import { useState, useTransition } from "react";

export function DeleteReservation({ bookingId }: { bookingId: number }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleDelete() {
    if (!confirm("Are you sure you want to delete this reservation?")) {
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await deleteReservationAction(bookingId);
      if (result?.error) {
        setError(result.error);
      }
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        className="rounded-sm border border-red-400/60 px-4 py-2 text-sm font-semibold text-red-300 transition-colors hover:bg-red-400/10 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Deleting..." : "Delete reservation"}
      </button>
      {error && (
        <p role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
