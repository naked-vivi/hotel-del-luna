"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import CountrySelect from "@/app/_components/account/country-select";
import Field from "@/app/_components/field";
import SubmitButton from "@/app/_components/submit-button";
import { Checkbox } from "@/app/_components/ui/checkbox";
import { Input } from "@/app/_components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { useOnlineCheckIn } from "@/app/_hooks/reservations/use-online-check-in";
import { LABEL_CLASS } from "@/app/_lib/constants";
import { arrivalTimeOptions, countryCodeFrom, formatClock } from "@/app/_lib/helpers";

function CheckInForm({ reservation, guest, settings }: CheckInFormProps) {
  const times = arrivalTimeOptions(settings);
  const [arrivalTime, setArrivalTime] = useState(reservation.arrivalTime ? formatClock(reservation.arrivalTime) : "");
  const [hasAgreed, setHasAgreed] = useState(Boolean(reservation.checkedInOnlineAt));
  const checkIn = useOnlineCheckIn();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    checkIn.mutate({
      bookingId: reservation.id,
      arrivalTime,
      countryCode: String(data.get("countryCode") ?? ""),
      nationalID: String(data.get("nationalID") ?? ""),
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7 border border-border bg-card p-6 sm:p-8">
      <Field label="When will you arrive?" htmlFor="arrivalTime" required>
        <Select value={arrivalTime} onValueChange={setArrivalTime}>
          <SelectTrigger id="arrivalTime" className="w-full">
            <SelectValue placeholder="Choose a time" />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {times.map((time) => (
              <SelectItem key={time.value} value={time.value}>
                Around {time.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">Running late? The front desk is awake all night.</p>
      </Field>

      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Where are you from?" htmlFor="countryCode" required>
          <CountrySelect id="countryCode" name="countryCode" defaultCode={countryCodeFrom(guest)} />
        </Field>
        <Field label="ID or passport number" htmlFor="nationalID" required>
          <Input id="nationalID" name="nationalID" defaultValue={guest?.nationalID ?? ""} autoComplete="off" required />
        </Field>
      </div>

      <label htmlFor="house-rules" className="flex items-start gap-4 border-t border-border pt-6">
        <Checkbox id="house-rules" checked={hasAgreed} onCheckedChange={(value) => setHasAgreed(value === true)} className="mt-0.5" />
        <span className="space-y-1.5">
          <span className="block text-[15px] text-foreground">I have read the house rules</span>
          <span className="block text-sm text-muted-foreground">
            Check-in from {formatClock(settings.checkInTime)}, check-out by {formatClock(settings.checkOutTime)}.
          </span>
        </span>
      </label>

      <div className="flex flex-col-reverse gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Link href={`/account/reservations/${reservation.id}`} className={`${LABEL_CLASS} transition-colors hover:text-gold`}>
          Not now
        </Link>
        <SubmitButton
          isPending={checkIn.isPending}
          disabled={!arrivalTime || !hasAgreed}
          pendingLabel="Checking you in"
        >
          {reservation.checkedInOnlineAt ? "Save changes" : "Check in online"}
        </SubmitButton>
      </div>
    </form>
  );
}

export default CheckInForm;
