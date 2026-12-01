import Image from "next/image";
import Link from "next/link";
import Button from "@/app/_components/Button";
import CabinPhoto from "@/app/_components/CabinPhoto";
import { getCabins } from "@/app/_lib/data-service";
import { formatCount, formatPrice } from "@/app/_lib/format";
import heroImage from "@/public/images/hero-cabin.webp";

export default async function Home() {
  const cabins = await getCabins();

  return (
    <main>
      <section className="relative isolate flex min-h-[76svh] items-end overflow-hidden bg-[var(--color-forest)] px-5 pb-16 pt-24 sm:min-h-[82svh] sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
        <Image
          src={heroImage}
          alt="A dark timber cabin with warmly lit windows, set on a lawn in front of a forest"
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 z-0 bg-gradient-to-t from-[#15231d]/85 via-[#15231d]/25 to-[#15231d]/10" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] text-white">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/80 sm:text-xs">
            A quieter kind of luxury
          </p>
          <h1 className="max-w-4xl text-6xl leading-[0.92] tracking-[-0.035em] sm:text-7xl lg:text-[104px]">
            Find your <span className="italic">quiet place.</span>
          </h1>
          <div className="mt-8 flex flex-col gap-7 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-lg text-sm leading-7 text-white/90 sm:text-base">
              Thoughtfully designed cabins, surrounded by nature. A slower pace, a deeper breath, and a stay worth remembering.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Button href="/cabins" size="lg" className="shrink-0 whitespace-nowrap bg-white text-[var(--color-forest)] hover:bg-[var(--color-sand)]">
                Discover our cabins
              </Button>
              <Link href="/about" className="border-b border-white/60 pb-1 text-sm text-white transition-colors hover:border-white focus-visible:outline-white">
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="max-w-lg">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)] sm:text-xs">The Wild Oasis</p>
            <h2 className="text-5xl leading-[0.98] tracking-[-0.025em] text-[var(--color-forest)] sm:text-6xl lg:text-7xl">A different rhythm of life.</h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-[var(--color-stone)] sm:text-base sm:leading-8">
              Step away from the everyday and settle into the quiet. Thoughtful spaces and the surrounding landscape invite you to slow down and make room for what matters.
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-forest)] transition-colors hover:text-[var(--color-olive)]">
              Get to know us <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <figure className="relative flex aspect-[4/3] items-end overflow-hidden rounded-[8px] bg-[var(--color-forest)]">
            <Image
              src="/images/home-landscape.webp"
              alt="Morning light breaking through mist over a forested valley"
              fill
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, calc(100vw - 2.5rem)"
              className="object-cover object-center"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            <figcaption className="relative p-7 font-editorial text-3xl leading-tight text-white sm:p-10 sm:text-4xl">A quieter kind of luxury.</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-[var(--color-sand)] px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)] sm:text-xs">Stay a little longer</p>
              <h2 className="text-5xl leading-none tracking-[-0.025em] text-[var(--color-forest)] sm:text-6xl">Cabins to come home to.</h2>
            </div>
            <Link href="/cabins" className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-forest)] transition-colors hover:text-[var(--color-olive)]">View all cabins <span aria-hidden="true">→</span></Link>
          </div>
          {cabins.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2">
              {cabins.slice(0, 2).map((cabin, index) => (
                <article key={cabin.id} className={index === 1 ? "md:mt-16" : ""}>
                  <Link href={`/cabins/${cabin.id}`} className="group block focus-visible:outline-offset-4">
                    <div className="relative aspect-[5/4] overflow-hidden rounded-[6px] bg-[var(--color-ivory)]">
                      <CabinPhoto src={cabin.image} name={cabin.name} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                    </div>
                    <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-3xl text-[var(--color-forest)]">Cabin {cabin.name}</h3>
                        <p className="mt-1 text-xs text-[var(--color-stone)]">Up to {formatCount(cabin.maxCapacity, "guest")}</p>
                      </div>
                      <p className="text-sm font-semibold text-[var(--color-ink)]">
                        {formatPrice(cabin.regularPrice - cabin.discount)} <span className="font-normal text-[var(--color-stone)]">/ night</span>
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="border-t border-[var(--color-forest)]/15 py-8 text-sm text-[var(--color-stone)]">Cabin details are currently unavailable.</p>
          )}
        </div>
      </section>

      <section className="px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <figure className="relative order-2 aspect-[4/3] overflow-hidden rounded-[8px] bg-[var(--color-forest)] lg:order-1">
            <Image
              src="/images/home-interior.webp"
              alt="A warm timber interior with a hanging fireplace and a large window onto the trees"
              fill
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, calc(100vw - 2.5rem)"
              className="object-cover object-center"
            />
          </figure>
          <div className="order-1 lg:order-2">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)] sm:text-xs">Room to breathe</p>
            <h2 className="text-5xl leading-[0.98] tracking-[-0.025em] text-[var(--color-forest)] sm:text-6xl">Let the day unfold at its own pace.</h2>
            <p className="mt-7 text-sm leading-7 text-[var(--color-stone)] sm:text-base sm:leading-8">A good stay is made of unhurried mornings, quiet moments, and the comfort of having nowhere else to be.</p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-forest)] px-5 py-20 text-center text-white sm:px-10 sm:py-28 lg:px-16">
        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 sm:text-xs">Make space for stillness</p>
        <h2 className="mx-auto max-w-4xl text-5xl leading-[0.98] tracking-[-0.025em] sm:text-6xl lg:text-7xl">Your next escape is closer than you think.</h2>
        <Button href="/cabins" size="lg" className="mt-9 bg-[var(--color-ivory)] text-[var(--color-forest)] hover:bg-[var(--color-sand)]">Find your cabin</Button>
      </section>
    </main>
  );
}
