import { Suspense } from "react";

import { auth } from "@/app/_lib/auth";

export const metadata = {
  title: "Guest area",
};

export default function Page() {
  return (
    <div>
      <Suspense fallback={<WelcomeHeading name="Guest" />}>
        <Welcome />
      </Suspense>
    </div>
  );
}

async function Welcome() {
  const session = await auth();
  const firstName = session?.user?.name?.trim().split(/\s+/)[0] || "Guest";

  return <WelcomeHeading name={firstName} />;
}

function WelcomeHeading({ name }: { name: string }) {
  return (
    <h2 className="mb-7 text-2xl font-semibold text-amber-400">
      Welcome, {name}
    </h2>
  );
}
