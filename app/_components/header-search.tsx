"use client";

import Form from "next/form";
import { usePathname } from "next/navigation";
import HeaderSearchSelect from "@/app/_components/header-search-select";
import { SearchIcon } from "@/app/_components/icons/icons";
import { HEADER_SEARCH_FIELDS } from "@/app/_data/landing";

function HeaderSearch() {
  if (usePathname() !== "/") return null;

  return (
    <Form
      action="/cabins"
      aria-label="Find a cabin"
      className="absolute left-1/2 hidden -translate-x-1/2 items-stretch border border-foreground/15 bg-background/70 lg:flex"
    >
      {HEADER_SEARCH_FIELDS.map((field) => (
        <HeaderSearchSelect key={field.name} field={field} />
      ))}
      <button
        type="submit"
        aria-label="Search cabins"
        title="Search cabins"
        className="flex size-10 items-center justify-center bg-primary text-primary-foreground transition-opacity hover:opacity-80 focus-visible:outline-1 focus-visible:outline-ring"
      >
        <SearchIcon className="size-4" />
      </button>
    </Form>
  );
}

export default HeaderSearch;
