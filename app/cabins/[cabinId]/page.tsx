import { Reservation } from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import TextExpander from "@/app/_components/TextExpander";
import { formatCount } from "@/app/_lib/format";
import type { Metadata } from "next";
import Image from "next/image";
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
  const { name, description, maxCapacity, image } = cabin;

  return (
    <main className="mx-auto w-full max-w-7xl px-8 py-12">
      <div className="grid gap-8 lg:grid-cols-[3fr_4fr] lg:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Image
            src={image}
            alt={`Cabin ${name}`}
            fill
            sizes="(min-width: 80rem) 31.5rem, (min-width: 64rem) 38vw, calc(100vw - 4rem)"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="mb-4 text-4xl font-semibold">Cabin {name}</h1>
            <p className="mb-4 text-lg leading-8 text-slate-300">
              <TextExpander>{description}</TextExpander>
            </p>
            <p className="text-slate-300">For up to {formatCount(maxCapacity, "guest")}</p>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-semibold">
          Reserve {name} today. Pay on arrival.
        </h2>
        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>
      </section>
    </main>
  );
}
