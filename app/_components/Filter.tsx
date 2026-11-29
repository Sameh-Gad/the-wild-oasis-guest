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
      className="flex flex-wrap border border-slate-800"
      role="group"
    >
      {filterOptions.map((option) => (
        <button
          aria-pressed={activeFilter === option.value}
          className={`px-5 py-2 transition-colors hover:bg-slate-800 hover:text-amber-400 ${
            activeFilter === option.value ? "bg-slate-800 text-amber-400" : ""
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
