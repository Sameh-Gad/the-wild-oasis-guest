"use client";

import { useActionState } from "react";
import Image from "next/image";
import type { Guest } from "@/app/_lib/data-service";
import { updateGuestAction } from "@/app/_lib/actions";
import { COUNTRIES, getCountryByName } from "@/app/_lib/countries";
import SubmitButton from "@/app/_components/SubmitButton";

export default function ProfileForm({ guest }: { guest: Guest }) {
  const [state, formAction] = useActionState(updateGuestAction, {});
  const country = getCountryByName(guest.nationality);

  return (
    <form action={formAction} className="max-w-3xl rounded-[10px] border border-[var(--color-sand)] bg-white p-5 shadow-[0_12px_32px_-28px_rgba(36,59,50,0.35)] sm:p-8">
      <div className="mb-7 flex items-center gap-4 border-b border-[var(--color-sand)] pb-6">
        {guest.countryFlag ? (
          <Image
            src={guest.countryFlag}
            alt={guest.nationality ? `Flag of ${guest.nationality}` : "Country flag"}
            width={40}
            height={28}
            unoptimized
            className="h-7 w-10 rounded-sm object-cover shadow-sm"
          />
        ) : country ? (
          <span aria-label={`Flag of ${country.name}`} className="text-3xl" role="img">{country.emoji}</span>
        ) : null}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-olive)]">Guest profile</p>
          <h2 className="mt-1 font-editorial text-3xl text-[var(--color-forest)]">Your details</h2>
        </div>
      </div>

      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-[var(--color-ink)]" htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            name="fullName"
            defaultValue={guest.fullName}
            disabled
            className="min-h-12 rounded-[6px] border border-[var(--color-sand)] bg-[var(--color-ivory)] px-4 py-3 text-[var(--color-ink)] disabled:text-[var(--color-stone)]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-[var(--color-ink)]" htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            defaultValue={guest.email}
            disabled
            className="min-h-12 rounded-[6px] border border-[var(--color-sand)] bg-[var(--color-ivory)] px-4 py-3 text-[var(--color-ink)] disabled:text-[var(--color-stone)]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[var(--color-ink)]">National ID</span>
          <p className="min-h-12 rounded-[6px] border border-[var(--color-sand)] bg-[var(--color-ivory)] px-4 py-3 text-sm text-[var(--color-stone)]">
            Not collected in this demo. Please never enter a real national ID here.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-[var(--color-ink)]" htmlFor="nationality">Nationality</label>
          <select
            id="nationality"
            name="nationality"
            required
            defaultValue={getCountryByName(guest.nationality)?.code ?? ""}
            className="min-h-12 rounded-[6px] border border-[var(--color-sand)] bg-white px-4 py-3 text-[var(--color-ink)]"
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
        </div>
      </div>

      {state.error && (
        <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.error}
        </p>
      )}
      {state.success && (
        <p role="status" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          Profile updated successfully.
        </p>
      )}

      <div className="mt-7 border-t border-[var(--color-sand)] pt-6">
        <SubmitButton pendingLabel="Updating...">Update profile</SubmitButton>
      </div>
    </form>
  );
}
