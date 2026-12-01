import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/app/_components/Button";
import { signInAction } from "@/app/_lib/actions";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <main className="mx-auto grid w-full max-w-screen-2xl flex-1 md:grid-cols-2">
      <figure className="relative h-44 overflow-hidden bg-[var(--color-forest)] sm:h-56 md:h-auto md:min-h-[calc(100vh-13rem)]">
        <Image
          src="/images/hero-cabin.webp"
          alt="A dark timber cabin with warmly lit windows, set on a lawn in front of a forest"
          fill
          priority
          sizes="(min-width: 48rem) 50vw, 100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[rgba(20,36,30,0.68)] via-transparent to-transparent" />
        <figcaption className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.2em] text-white sm:bottom-8 sm:left-8">
          The Wild Oasis
        </figcaption>
      </figure>

      <section className="flex items-center justify-center px-5 py-10 sm:px-10 sm:py-14">
        <div className="w-full max-w-md">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-olive)]">
            Your guest space
          </p>
          <h1 className="font-editorial text-5xl leading-tight tracking-tight text-[var(--color-forest)] sm:text-6xl">
            Welcome back.
          </h1>
          <p className="mt-4 text-base text-[var(--color-ink)]/70 sm:text-lg">
            Your quiet escape awaits.
          </p>
          <form action={signInAction} className="mt-9">
            <Button type="submit" className="min-h-14 w-full px-6 py-4 text-base">
              Continue with Google
            </Button>
          </form>
          <p className="mt-5 text-center text-xs leading-5 text-[var(--color-stone)]">
            Continue securely with your Google account.
          </p>
        </div>
      </section>
    </main>
  );
}
