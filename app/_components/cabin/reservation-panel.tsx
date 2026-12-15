"use client";

import { cn } from "cn";
import BreakfastToggle from "@/app/_components/cabin/breakfast-toggle";
import GuestCountSelect from "@/app/_components/cabin/guest-count-select";
import NightsDivider from "@/app/_components/cabin/nights-divider";
import PriceSummary from "@/app/_components/cabin/price-summary";
import StayCalendar from "@/app/_components/cabin/stay-calendar";
import StayDateTile from "@/app/_components/cabin/stay-date-tile";
import Field from "@/app/_components/field";
import LoadingDots from "@/app/_components/loading-dots";
import { LABEL_CLASS, TEXTAREA_CLASS } from "@/app/_lib/constants";
import { calculatePrice, maxGuestsFor, stayRangeError } from "@/app/_lib/helpers";

function ReservationPanel({ lead, idPrefix, cabin, settings, form, booked, isLoadingDates, action }: ReservationPanelProps) {
  const breakdown = calculatePrice(cabin, form.range, form.numGuests, form.hasBreakfast, settings.breakfastPrice);
  const rangeError = form.range.from && form.range.to ? stayRangeError(form.range, settings) : null;

  return (
    <div className="space-y-8 @container">
      {lead}

      <div className="grid grid-cols-2 gap-4 @3xl:grid-cols-[minmax(0,1fr)_12rem_minmax(0,1fr)] @3xl:items-center @3xl:gap-0">
        <StayDateTile
          label="Check-in"
          date={form.range.from}
          hint={`from ${settings.checkInTime}`}
          isActive={!form.range.from}
        />
        <NightsDivider nights={breakdown.nights} className="order-last col-span-2 @3xl:order-none @3xl:col-span-1" />
        <StayDateTile
          label="Check-out"
          date={form.range.to}
          hint={`by ${settings.checkOutTime}`}
          isActive={Boolean(form.range.from && !form.range.to)}
        />
      </div>

      <div className="grid gap-8 @5xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          {isLoadingDates ? (
            <div className="flex h-full min-h-96 items-center justify-center border border-border bg-card text-gold">
              <LoadingDots label="Checking which nights are free" />
            </div>
          ) : (
            <StayCalendar range={form.range} booked={booked} settings={settings} onChange={form.setRange} />
          )}
        </div>

        <div className="flex flex-col gap-4">
          <Field label="Guests" htmlFor={`${idPrefix}-guests`} required>
            <GuestCountSelect
              id={`${idPrefix}-guests`}
              max={maxGuestsFor(cabin, settings)}
              value={form.numGuests}
              onChange={form.setNumGuests}
            />
          </Field>

          <div className="border border-border bg-card p-4">
            <BreakfastToggle
              id={`${idPrefix}-breakfast`}
              checked={form.hasBreakfast}
              price={settings.breakfastPrice}
              onChange={form.setHasBreakfast}
            />
          </div>

          <div className="flex flex-1 flex-col gap-2.5">
            <label htmlFor={`${idPrefix}-observations`} className={LABEL_CLASS}>
              A note for the front desk
            </label>
            <textarea
              id={`${idPrefix}-observations`}
              value={form.observations}
              onChange={(event) => form.setObservations(event.target.value)}
              maxLength={1000}
              placeholder="A late arrival, an allergy, a celebration..."
              className={cn(TEXTAREA_CLASS, "min-h-20 flex-1")}
            />
          </div>

          <div className="border-t border-border pt-4">
            <PriceSummary breakdown={breakdown} numGuests={form.numGuests} hasBreakfast={form.hasBreakfast} />
          </div>

          {rangeError && <p className="text-xs text-destructive">{rangeError}</p>}

          {action}
          <p className="text-xs text-muted-foreground">Nothing to pay today. You settle the bill at the front desk.</p>
        </div>
      </div>
    </div>
  );
}

export default ReservationPanel;
