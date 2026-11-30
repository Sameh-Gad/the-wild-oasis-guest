import type { Metadata } from "next";
import { Suspense } from "react";
import CabinList from "../_components/CabinList";
import Filter from "../_components/Filter";

export const metadata: Metadata = {
  title: "Cabins",
};

export default function Page({ searchParams }: PageProps<"/cabins">) {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
      <header className="mb-12 max-w-3xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-olive)]">
          Stay a little longer
        </p>
        <h1 className="font-editorial text-5xl leading-[0.98] tracking-tight text-[var(--color-forest)] sm:text-6xl lg:text-7xl">
          Find your retreat.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--color-ink)]/75 sm:text-lg sm:leading-8">
          Take a slower breath and find the cabin that feels right for your
          stay. Browse by the space you need, then explore each cabin in detail.
        </p>
        <p className="mt-4 text-xs leading-5 text-[var(--color-stone)]">
          Images are illustrative and may not represent the actual cabins.
        </p>
      </header>

      <section aria-label="Cabin collection">
        <div className="mb-8 flex flex-col gap-4 border-y border-[var(--color-sand)] py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-[var(--color-forest)]">
            Choose by guest capacity
          </p>
          <Suspense fallback={null}>
            <Filter />
          </Suspense>
        </div>
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[var(--color-sand)] bg-white p-8 text-center text-sm text-[var(--color-stone)]" role="status">
              Gathering the cabins…
            </div>
          }
        >
          <CabinList searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}
