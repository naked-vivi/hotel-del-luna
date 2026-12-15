"use client";

import { useState } from "react";
import { startOfDay } from "date-fns";
import { cn } from "cn";
import { CalendarIcon } from "@/app/_components/icons/icons";
import { Calendar } from "@/app/_components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/app/_components/ui/popover";
import { SEARCH_TRIGGER_CLASSES } from "@/app/_lib/constants";
import { formatSearchRange, nightsBetween, pluralize } from "@/app/_lib/helpers";

function SearchDatesField({ variant, range, onChange }: SearchDatesFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const today = startOfDay(new Date());
  const label = formatSearchRange(range);
  const nights = range.from && range.to ? nightsBetween(range.from, range.to) : 0;

  function handleSelect(next: StayRange | undefined) {
    const to = next?.to && next.from && next.to > next.from ? next.to : undefined;
    onChange({ from: next?.from, to });
    if (next?.from && to) setIsOpen(false);
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          id={`search-dates-${variant}`}
          aria-label={label ? `Dates, ${label}` : "Choose your dates"}
          className={SEARCH_TRIGGER_CLASSES[variant]}
        >
          {variant === "header" && <CalendarIcon className="size-4 shrink-0" />}
          <span className={cn("truncate pt-0.5", !label && "opacity-75")}>{label || "Add dates"}</span>
          {variant !== "header" && nights > 0 && (
            <span className="shrink-0 pt-0.5 text-xs text-muted-foreground">{pluralize(nights, "night")}</span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto">
        <Calendar
          mode="range"
          numberOfMonths={2}
          resetOnSelect
          selected={{ from: range.from, to: range.to }}
          onSelect={handleSelect}
          defaultMonth={range.from ?? today}
          startMonth={today}
          disabled={{ before: today }}
        />
        <div className="mt-5 flex items-center justify-between gap-6 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="pt-0.5">{range.from && !range.to ? "Now pick the morning you leave" : "Pick the night you arrive"}</span>
          <button
            type="button"
            onClick={() => onChange({})}
            disabled={!range.from}
            className="pt-0.5 underline-offset-4 transition-colors hover:text-gold hover:underline disabled:opacity-40 disabled:hover:no-underline"
          >
            Clear dates
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default SearchDatesField;
