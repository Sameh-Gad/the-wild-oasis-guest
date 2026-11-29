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
    <div className="grid gap-8 md:grid-cols-2 lg:gap-12 xl:gap-14">
      {displayedCabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  ) : (
    <p>No cabins match your filter. Please try another option.</p>
  );
}
