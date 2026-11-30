import { getCabins } from "../_lib/data-service";
import CabinCard from "./CabinCard";

type CabinListProps = {
  searchParams: Promise<{ capacity?: string | string[] }>;
};

type CapacityFilter = "all" | "small" | "medium" | "large";


function normalizeCapacity(raw: string | string[] | undefined,): CapacityFilter {
  const value = Array.isArray(raw) ? raw[0] : raw;

  switch (value) {
    case "small":
    case "medium":
    case "large":
      return value;

    default:
      return "all";
  }
}

export default async function CabinList({ searchParams }: CabinListProps) {
  const params = await searchParams;
  const capacity = normalizeCapacity(params.capacity);

  const cabins = await getCabins();

  let displayedCabins = cabins;

  if (capacity === "small") {
    displayedCabins = cabins.filter((cabin) => cabin.maxCapacity <= 3);
  } else if (capacity === "medium") {
    displayedCabins = cabins.filter(
      (cabin) => cabin.maxCapacity >= 4 && cabin.maxCapacity <= 7,
    );
  } else if (capacity === "large") {
    displayedCabins = cabins.filter((cabin) => cabin.maxCapacity >= 8);
  }

  return displayedCabins.length > 0 ? (
    <div className="grid items-stretch gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
      {displayedCabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  ) : (
    <div className="rounded-[10px] border border-dashed border-[var(--color-sand)] bg-white/70 px-6 py-14 text-center">
      <p className="font-editorial text-3xl text-[var(--color-forest)]">
        No cabins in this group
      </p>
      <p className="mt-2 text-sm text-[var(--color-stone)]">
        Try another guest capacity to see the available cabins.
      </p>
    </div>
  );
}
