import type { Metadata } from "next";
import { Suspense } from "react";

import { auth } from "@/app/_lib/auth";
import { getGuest } from "@/app/_lib/data-service";
import ProfileForm from "@/app/_components/ProfileForm";

export const metadata: Metadata = {
  title: "Update profile",
};

export default function Page() {
  return (
    <div>
      <header className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">Your details</p>
        <h1 className="font-editorial text-4xl text-[var(--color-forest)] sm:text-5xl">My profile</h1>
      </header>
      <Suspense
        fallback={
          <p className="rounded-xl border border-[var(--color-sand)] bg-white p-5 text-sm text-[var(--color-stone)]" role="status">
            Loading profile...
          </p>
        }
      >
        <Profile />
      </Suspense>
    </div>
  );
}

async function Profile() {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) {
    return <h2>You must be logged in</h2>;
  }

  const guest = await getGuest(email);

  if (!guest) {
    return <h2>Guest not found</h2>;
  }

  return <ProfileForm guest={guest} />;
}
