import { Suspense } from "react";
import Button from "@/app/_components/Button";
import { auth } from "@/app/_lib/auth";

export const metadata = {
  title: "Guest area",
};

export default function Page() {
  return (
    <Suspense fallback={<WelcomeHeading name="Guest" />}>
      <Welcome />
    </Suspense>
  );
}

async function Welcome() {
  const session = await auth();
  const firstName = session?.user?.name?.trim().split(/\s+/)[0] || "Guest";

  return <WelcomeHeading name={firstName} />;
}

function WelcomeHeading({ name }: { name: string }) {
  return (
    <section className="overflow-hidden rounded-[1.5rem] border border-[var(--color-sand)] bg-white p-6 shadow-[0_24px_70px_-55px_rgba(36,59,50,0.5)] sm:p-10 lg:p-12">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-olive)]">
        Your guest space
      </p>
      <h1 className="font-editorial text-5xl leading-tight text-[var(--color-forest)] sm:text-6xl">
        Welcome, {name}.
      </h1>
      <p className="mt-5 max-w-xl text-base leading-8 text-[var(--color-ink)]/70">
        A place to keep your profile close, revisit your reservations, and find
        a little time away when you need it.
      </p>
      <Button href="/cabins" size="lg" className="mt-8 rounded-full px-7 py-4 text-base">
        Explore cabins
      </Button>
    </section>
  );
}
