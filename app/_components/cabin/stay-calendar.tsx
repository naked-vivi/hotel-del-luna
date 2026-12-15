"use client";

import { addDays, startOfDay } from "date-fns";
import { Calendar } from "@/app/_components/ui/calendar";
import { bookedDayMatchers } from "@/app/_lib/helpers";

function StayCalendar({ range, booked, settings, onChange }: StayCalendarProps) {
  const today = startOfDay(new Date());
  const lastDay = addDays(today, settings.bookingWindowDays);
  const bookedDays = bookedDayMatchers(booked);

  return (
    <div className="flex h-full flex-col justify-center gap-8 border border-border bg-card px-4 py-10 sm:px-8">
      <Calendar
        className="mx-auto w-fit max-w-full"
        mode="range"
        numberOfMonths={2}
        selected={{ from: range.from, to: range.to }}
        onSelect={(next) =>
          onChange({ from: next?.from, to: next?.to && next.from && next.to > next.from ? next.to : undefined })
        }
        min={settings.minBookingLength}
        max={settings.maxBookingLength}
        excludeDisabled
        defaultMonth={range.from ?? today}
        startMonth={today}
        endMonth={lastDay}
        disabled={[{ before: today }, { after: lastDay }, ...bookedDays]}
        modifiers={{ booked: bookedDays }}
        modifiersClassNames={{ booked: "bg-status-pending-bg text-status-pending! line-through" }}
      />
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-border pt-6 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 bg-status-pending-bg ring-1 ring-status-pending/40" />
          Already booked
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 bg-gold/15 ring-1 ring-gold/40" />
          Your nights
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 bg-primary" />
          Arrival and departure
        </span>
      </div>
    </div>
  );
}

export default StayCalendar;
