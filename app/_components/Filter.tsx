"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

type FilterValue = "all" | "small" | "medium" | "large";

const filterOptions: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All cabins" },
  { value: "small", label: "1—3 guests" },
  { value: "medium", label: "4—7 guests" },
  { value: "large", label: "8—12 guests" },
];

export default function Filter() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const capacity = searchParams.get("capacity");
  const activeFilter: FilterValue =
    filterOptions.find((option) => option.value === capacity)?.value ?? "all";

  function handleFilter(filter: FilterValue) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("capacity", filter);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div
      aria-label="Filter cabins by capacity"
      className="flex w-full flex-wrap gap-1 rounded-[8px] border border-[var(--color-sand)] bg-white p-1 sm:w-auto"
      role="group"
    >
      {filterOptions.map((option) => (
        <button
          aria-pressed={activeFilter === option.value}
          className={`min-h-10 flex-1 rounded-[5px] px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-terracotta)] sm:flex-none sm:text-sm ${
            activeFilter === option.value
              ? "bg-[var(--color-forest)] text-white"
              : "text-[var(--color-ink)]/75 hover:bg-[var(--color-ivory)] hover:text-[var(--color-forest)]"
          }`}
          key={option.value}
          onClick={() => handleFilter(option.value)}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
