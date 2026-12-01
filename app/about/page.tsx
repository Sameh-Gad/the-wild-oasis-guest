import aboutHero from "@/public/images/hero-cabin.webp";
import aboutInterior from "@/public/images/home-interior.webp";
import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/app/_components/Button";
import { getCabinCount } from "../_lib/data-service";

export const metadata: Metadata = {
  title: "About",
};

export default async function Page() {
  const cabinCount = await getCabinCount();

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-8 sm:py-16">
      <section className="grid items-center gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="max-w-xl py-4 lg:py-12">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-olive)]">
            The Wild Oasis
          </p>
          <h1 className="font-editorial text-5xl leading-[0.98] tracking-tight text-[var(--color-forest)] sm:text-6xl lg:text-7xl">
            Closer to nature. Closer to yourself.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-[var(--color-ink)]/75 sm:text-lg">
            A quieter kind of escape, made for taking a breath, finding your own
            pace, and making space for what matters.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button href="/cabins" size="lg" className="px-7 py-4 text-base">
              Explore cabins
            </Button>
            <p className="text-sm text-[var(--color-stone)]">
              <span className="block font-editorial text-2xl text-[var(--color-forest)]">{cabinCount}</span>
              cabins to discover
            </p>
          </div>
        </div>
        <figure className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-[var(--color-sand)] lg:aspect-[5/4]">
          <Image
            src={aboutHero}
            alt="A dark timber cabin with warmly lit windows, set on a lawn in front of a forest"
            fill
            placeholder="blur"
            priority
            sizes="(min-width: 80rem) 42rem, (min-width: 64rem) 52vw, calc(100vw - 2.5rem)"
            className="object-cover"
          />
        </figure>
      </section>

      <section className="mt-20 grid items-center gap-8 border-t border-[var(--color-sand)] pt-12 sm:mt-28 sm:pt-16 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <figure className="relative order-2 aspect-[4/3] overflow-hidden rounded-[6px] bg-[var(--color-sand)] lg:order-1 lg:aspect-[5/4]">
          <Image
            src={aboutInterior}
            alt="A warm timber interior with a hanging fireplace and a large window onto the trees"
            fill
            sizes="(min-width: 1280px) 670px, (min-width: 1024px) 55vw, calc(100vw - 2.5rem)"
            className="object-cover object-center"
          />
        </figure>
        <div className="order-1 max-w-xl lg:order-2">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">01 / The story</p>
          <h2 className="font-editorial text-4xl leading-tight text-[var(--color-forest)] sm:text-5xl">
            A little more room to breathe.
          </h2>
          <p className="mt-5 text-base leading-8 text-[var(--color-ink)]/75">
            The Wild Oasis is an invitation to step outside the rush of everyday
            life. Come for a change of scenery; leave a little more room for the
            things that matter to you.
          </p>
        </div>
      </section>

      <section className="mt-20 grid gap-8 border-t border-[var(--color-sand)] py-12 sm:mt-28 sm:grid-cols-2 sm:gap-12 sm:py-16">
        <div className="max-w-lg">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">02 / The experience</p>
          <h2 className="font-editorial text-4xl leading-tight text-[var(--color-forest)] sm:text-5xl">
            Let the day unfold at your pace.
          </h2>
          <p className="mt-5 text-base leading-8 text-[var(--color-ink)]/75">
            No schedule to keep and no particular way to spend your time. Find a
            rhythm that feels like yours, whether the day is full or wonderfully
            quiet.
          </p>
        </div>
        <div className="flex flex-col justify-center border-l-2 border-[var(--color-terracotta)] pl-6 sm:ml-6 sm:pl-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">03 / Hospitality &amp; comfort</p>
          <h2 className="font-editorial text-3xl leading-tight text-[var(--color-forest)] sm:text-4xl">
            Welcome in. Settle down.
          </h2>
          <p className="mt-4 max-w-md text-base leading-8 text-[var(--color-ink)]/75">
            A stay should feel easy from the moment you arrive. Our idea of
            hospitality is simple: a warm welcome, thoughtful comfort, and room
            to make the experience your own.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-[10px] bg-[var(--color-forest)] px-7 py-10 text-white sm:px-12 sm:py-14">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">04 / Connection with nature</p>
        <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-4xl leading-tight sm:text-5xl">
              Make room for the quiet moments.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Step away from the familiar pace and notice the small things: the
              changing light, the sound of the day, and the feeling of being
              present.
            </p>
          </div>
          <Button href="/cabins" size="lg" className="w-fit bg-white text-[var(--color-forest)] hover:bg-[var(--color-ivory)]">
            Explore cabins
          </Button>
        </div>
      </section>
    </main>
  );
}
