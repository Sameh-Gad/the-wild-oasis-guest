import type { Metadata } from "next";
import { Suspense } from "react";
import CabinList from "../_components/CabinList";
import Filter from "../_components/Filter";
import Spinner from "../_components/Spinner";

export const metadata: Metadata = {
  title: "Cabins",
};

export default function Page({searchParams,}: PageProps<"/cabins">) {
   return (
    <main className="mx-auto w-full max-w-7xl px-8 py-12">
      <h1 className="mb-8 text-4xl font-semibold">Our Luxury Cabins</h1>
      <p className="mb-10 max-w-3xl text-lg text-slate-300">
        Explore our collection of secluded cabins, each designed for a
        comfortable stay surrounded by nature.
      </p>
      <div className="mb-8 flex justify-end">
        <Suspense fallback={null}>
          <Filter />
        </Suspense>
      </div>
      <Suspense fallback={<Spinner />}>
        <CabinList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
