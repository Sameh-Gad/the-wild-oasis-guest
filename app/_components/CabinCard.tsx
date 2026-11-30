import type { Cabin } from "@/app/_lib/data-service";
import { formatCount, formatPrice } from "@/app/_lib/format";
import Link from "next/link";
import CabinPhoto from "./CabinPhoto";

type CabinCardProps = {
  cabin: Cabin;
};

export default function CabinCard({ cabin }: CabinCardProps) {
  const { id, name, maxCapacity, regularPrice, discount, image } = cabin;
  const finalPrice = regularPrice - discount;

  return (
    <article className="group overflow-hidden rounded-[10px] border border-[var(--color-sand)] bg-white shadow-[0_12px_32px_-28px_rgba(36,59,50,0.45)] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none">
      <Link
        href={`/cabins/${id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[var(--color-sand)] focus-visible:outline-offset-[-5px]"
        aria-label={`View Cabin ${name}`}
      >
        <CabinPhoto
          src={image}
          name={name}
          sizes="(min-width: 80rem) 30rem, (min-width: 64rem) 28vw, (min-width: 40rem) 45vw, calc(100vw - 2.5rem)"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </Link>

      <div className="flex min-h-56 flex-col p-5 sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">
              The Wild Oasis
            </p>
            <h2 className="font-editorial text-3xl leading-tight text-[var(--color-forest)]">
              Cabin {name}
            </h2>
          </div>
          <p className="shrink-0 rounded-[5px] bg-[var(--color-ivory)] px-3 py-2 text-xs font-semibold text-[var(--color-forest)]">
            Up to {formatCount(maxCapacity, "guest")}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 border-t border-[var(--color-sand)] pt-5">
          <span className="text-xl font-semibold text-[var(--color-forest)]">
            {formatPrice(finalPrice)}
          </span>
          {discount > 0 && (
            <span className="text-sm text-[var(--color-stone)] line-through">
              {formatPrice(regularPrice)}
            </span>
          )}
          <span className="text-xs text-[var(--color-stone)]">per night</span>
        </div>

        <Link
          href={`/cabins/${id}`}
          className="mt-5 inline-flex min-h-11 items-center justify-between rounded-[4px] bg-[var(--color-forest)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-olive)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-terracotta)]"
        >
          View details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
