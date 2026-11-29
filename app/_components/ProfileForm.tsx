"use client";

import { useActionState } from "react";
import type { Guest } from "@/app/_lib/data-service";
import { updateGuestAction } from "@/app/_lib/actions";
import { COUNTRIES, getCountryByName } from "@/app/_lib/countries";
import SubmitButton from "@/app/_components/SubmitButton";

export default function ProfileForm({ guest }: { guest: Guest }) {
  const [state, formAction] = useActionState(updateGuestAction, {});

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-3">
      <label htmlFor="fullName">Full Name</label>
      <input
        id="fullName"
        name="fullName"
        defaultValue={guest.fullName}
        disabled
        className="rounded-sm border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 disabled:opacity-70"
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        defaultValue={guest.email}
        disabled
        className="rounded-sm border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 disabled:opacity-70"
      />

      <label htmlFor="nationalID">National ID</label>
      <input
        id="nationalID"
        name="nationalID"
        defaultValue={guest.nationalID ?? ""}
        required
        minLength={4}
        maxLength={25}
        pattern="[A-Za-z0-9-]{4,25}"
        title="Enter 4 to 25 letters, numbers, or hyphens."
        className="rounded-sm border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
      />

      <label htmlFor="nationality">Nationality</label>
      <select
        id="nationality"
        name="nationality"
        required
        defaultValue={getCountryByName(guest.nationality)?.code ?? ""}
        className="rounded-sm border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
      >
        <option value="" disabled>
          Select nationality...
        </option>
        {COUNTRIES.map((country) => (
          <option key={country.code} value={country.code}>
            {country.name} {country.emoji}
          </option>
        ))}
      </select>

      {state.error && (
        <p role="alert" className="text-sm text-red-400">
          {state.error}
        </p>
      )}
      {state.success && (
        <p role="status" className="text-sm text-green-400">
          Profile updated successfully.
        </p>
      )}

      <SubmitButton pendingLabel="Updating...">Update profile</SubmitButton>
    </form>
  );
}
