"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import FilterButton from "@/app/_components/filter-button";
import { CAPACITY_FILTERS } from "@/app/_lib/constants";

function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const activeFilter = searchParams.get("capacity") ?? "all";

  function handleFilter(filter: CapacityFilter) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("capacity", filter);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div role="group" aria-label="Filter cabins by group size" className="no-scrollbar flex max-w-full overflow-x-auto border border-input">
      {CAPACITY_FILTERS.map(({ value, label }) => (
        <FilterButton key={value} filter={value} activeFilter={activeFilter} onClick={handleFilter}>
          {label}
        </FilterButton>
      ))}
    </div>
  );
}

export default Filter;
