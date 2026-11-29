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
    <Suspense
      fallback={
        <p className="text-slate-300" role="status">
          Loading profile...
        </p>
      }
    >
      <Profile />
    </Suspense>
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
