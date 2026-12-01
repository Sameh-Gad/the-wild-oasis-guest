import { Reservation } from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import TextExpander from "@/app/_components/TextExpander";
import { formatCount, formatPrice } from "@/app/_lib/format";
import type { Metadata } from "next";
import CabinPhoto from "@/app/_components/CabinPhoto";
import Link from "next/link";
import { Suspense } from "react";
import { getCabin, getCabins } from "../../_lib/data-service";

type Props = {
  params: Promise<{ cabinId: string }>;
};

export async function generateStaticParams() {
  const cabins = await getCabins();

  return cabins.map((cabin) => ({
    cabinId: String(cabin.id),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cabinId } = await params;
  const { name } = await getCabin(cabinId);

  return { title: `Cabin ${name}` };
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<Spinner />}>
      <CabinPage params={params} />
    </Suspense>
  );
}

async function CabinPage({ params }: Props) {
  const { cabinId } = await params;
  const cabin = await getCabin(cabinId);
  const { name, description, maxCapacity, image, regularPrice, discount } = cabin;
  const nightlyPrice = regularPrice - discount;

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[var(--color-stone)]">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link className="hover:text-[var(--color-forest)]" href="/">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link className="hover:text-[var(--color-forest)]" href="/cabins">Cabins</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-[var(--color-forest)]">Cabin {name}</li>
        </ol>
      </nav>

      <header className="mb-9 flex flex-col gap-5 border-b border-[var(--color-sand)] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-olive)]">
            Your own quiet corner
          </p>
          <h1 className="font-editorial text-5xl leading-none tracking-tight text-[var(--color-forest)] sm:text-6xl">
            Cabin {name}
          </h1>
          <p className="mt-4 text-sm text-[var(--color-ink)]/70">
            Comfortably accommodates {formatCount(maxCapacity, "guest")}
          </p>
        </div>
        <p className="text-sm text-[var(--color-stone)]">
          <span className="block text-2xl font-semibold text-[var(--color-forest)]">
            {formatPrice(nightlyPrice)}
          </span>
          per night{discount > 0 ? <span className="ml-2 line-through">{formatPrice(regularPrice)}</span> : null}
        </p>
      </header>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-12">
        <div className="min-w-0">
          <figure className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-[var(--color-sand)] sm:aspect-[16/10]">
            <CabinPhoto
              src={image}
              name={name}
              sizes="(min-width: 80rem) 48rem, (min-width: 64rem) 56vw, calc(100vw - 2.5rem)"
              className="object-cover"
            />
          </figure>
          <p className="mt-3 text-xs leading-5 text-[var(--color-stone)]">
            Images are illustrative and may not represent the actual cabins.
          </p>

          <section aria-labelledby="cabin-description" className="py-9 sm:py-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">
              Settle into the quiet
            </p>
            <h2 id="cabin-description" className="mb-5 font-editorial text-4xl leading-tight text-[var(--color-forest)] sm:text-5xl">
              A stay shaped around your pace.
            </h2>
            <div className="max-w-3xl text-base leading-8 text-[var(--color-ink)]/75">
              <TextExpander>{description}</TextExpander>
            </div>
          </section>

          <section aria-label="Cabin information" className="grid gap-4 border-t border-[var(--color-sand)] py-7 sm:grid-cols-2">
            <div className="rounded-[8px] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-stone)]">Capacity</p>
              <p className="mt-2 font-editorial text-2xl text-[var(--color-forest)]">Up to {formatCount(maxCapacity, "guest")}</p>
            </div>
            <div className="rounded-[8px] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-stone)]">Nightly rate</p>
              <p className="mt-2 font-editorial text-2xl text-[var(--color-forest)]">{formatPrice(nightlyPrice)}</p>
            </div>
          </section>
        </div>

        <aside aria-labelledby="reservation-heading" className="self-start lg:sticky lg:top-6">
          <div className="mb-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">
              Make it yours
            </p>
            <h2 id="reservation-heading" className="font-editorial text-3xl text-[var(--color-forest)]">
              Plan your stay
            </h2>
          </div>
          <Suspense fallback={<Spinner />}>
            <Reservation cabin={cabin} />
          </Suspense>
        </aside>
      </div>
    </main>
  );
}
