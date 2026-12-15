"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { cn } from "cn";
import BookingField from "@/app/_components/landing/booking-field";
import GuestStepper from "@/app/_components/search/guest-stepper";
import SearchDatesField from "@/app/_components/search/search-dates-field";
import { CalendarIcon, SearchIcon, UsersIcon } from "@/app/_components/icons/icons";
import { Button } from "@/app/_components/ui/button";
import { DEFAULT_SEARCH_GUESTS, RESULTS_ANCHOR_ID, STAY_SEARCH_CLASSES } from "@/app/_lib/constants";
import { searchQueryFrom, searchRangeFrom, toISODate } from "@/app/_lib/helpers";

function StaySearch({ variant, initial }: StaySearchProps) {
  const router = useRouter();
  const [range, setRange] = useState<StayRange>(() => searchRangeFrom(initial));
  const [guests, setGuests] = useState(initial?.guests ?? DEFAULT_SEARCH_GUESTS);
  const isCompact = variant === "header";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const hasDates = Boolean(range.from && range.to);
    const query = searchQueryFrom({
      from: hasDates && range.from ? toISODate(range.from) : null,
      to: hasDates && range.to ? toISODate(range.to) : null,
      guests,
    });
    router.push(`/cabins?${query}#${RESULTS_ANCHOR_ID}`);
  }

  const dates = <SearchDatesField variant={variant} range={range} onChange={setRange} />;
  const stepper = <GuestStepper variant={variant} value={guests} onChange={setGuests} />;

  if (isCompact) {
    return (
      <form onSubmit={handleSubmit} aria-label="Find a cabin" className={STAY_SEARCH_CLASSES.header}>
        {dates}
        <div className="border-l border-foreground/15">{stepper}</div>
        <button
          type="submit"
          aria-label="Search cabins"
          title="Search cabins"
          className="flex size-10 shrink-0 items-center justify-center bg-primary text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-1 focus-visible:outline-ring"
        >
          <SearchIcon className="size-4" />
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Find a cabin" className={STAY_SEARCH_CLASSES[variant]}>
      <BookingField label="When" htmlFor={`search-dates-${variant}`} icon={CalendarIcon}>
        {dates}
      </BookingField>
      <BookingField label="Guests" htmlFor={`search-guests-${variant}`} icon={UsersIcon}>
        {stepper}
      </BookingField>
      <Button type="submit" size="lg" className={cn("h-auto min-h-14", variant === "hero" && "sm:col-span-2")}>
        <SearchIcon />
        {variant === "hero" ? "Find a cabin" : "Search"}
      </Button>
    </form>
  );
}

export default StaySearch;
