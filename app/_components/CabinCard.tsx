import type { Cabin } from "@/app/_lib/data-service";
import { formatCount, formatPrice } from "@/app/_lib/format";
import Image from "next/image";
import Link from "next/link";

type CabinCardProps = {
  cabin: Cabin;
};

export default function CabinCard({ cabin }: CabinCardProps) {
  const { id, name, maxCapacity, regularPrice, discount, image } = cabin;
  const finalPrice = regularPrice - discount;

  return (
    <article className="grid overflow-hidden rounded-lg border border-slate-800 bg-slate-900 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-72">
        <Image
          alt={`Cabin ${name}`}
          className="object-cover sm:border-r sm:border-slate-800"
          fill
         sizes="(min-width: 80rem) 16rem, (min-width: 48rem) 20vw, (min-width: 40rem) 40vw, calc(100vw - 4rem)"
          src={image}
        />
      </div>

      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div>
          <h2 className="mb-2 text-2xl font-semibold">Cabin {name}</h2>
          <p className="text-slate-300">For up to {formatCount(maxCapacity, "guest")}</p>
        </div>

        <div className="mt-auto flex flex-wrap items-baseline gap-x-3">
          <span className="text-xl font-semibold">
            {formatPrice(finalPrice)}
          </span>
          {discount > 0 && (
            <span className="text-slate-400 line-through">
              {formatPrice(regularPrice)}
            </span>
          )}
          <span className="text-sm text-slate-400">per night</span>
        </div>

        <Link
          href={`/cabins/${id}`}
          className="self-start font-semibold text-amber-400 transition-colors hover:text-amber-300"
        >
          Details &amp; reservation &rarr;
        </Link>
      </div>
    </article>
  );
}
