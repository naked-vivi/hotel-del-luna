"use client";

import { usePathname } from "next/navigation";
import StaySearch from "@/app/_components/search/stay-search";

function HeaderSearch() {
  if (usePathname() !== "/") return null;

  return (
    <div className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
      <StaySearch variant="header" />
    </div>
  );
}

export default HeaderSearch;
