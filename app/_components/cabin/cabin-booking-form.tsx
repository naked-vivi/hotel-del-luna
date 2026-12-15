"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import ReservationPanel from "@/app/_components/cabin/reservation-panel";
import FormMessage from "@/app/_components/form-message";
import LoadingDots from "@/app/_components/loading-dots";
import SubmitButton from "@/app/_components/submit-button";
import { Button } from "@/app/_components/ui/button";
import { useCabinAvailability } from "@/app/_hooks/cabins/use-cabin-availability";
import { useCreateReservation } from "@/app/_hooks/cabins/use-create-reservation";
import { useStayForm } from "@/app/_hooks/reservations/use-stay-form";
import { EYEBROW_CLASS, PANEL_ACTION_CLASS } from "@/app/_lib/constants";
import { maxGuestsFor, searchQueryFrom, searchRangeFrom, stayRangeError, toISODate } from "@/app/_lib/helpers";

function CabinBookingForm({ cabin, settings, initial }: CabinBookingFormProps) {
  const { status } = useSession();
  const availability = useCabinAvailability(cabin.id);
  const createReservation = useCreateReservation();
  const form = useStayForm({
    range: searchRangeFrom(initial),
    numGuests: Math.min(initial.guests ?? 1, maxGuestsFor(cabin, settings)),
    hasBreakfast: false,
    observations: "",
  });
  const rangeError = stayRangeError(form.range, settings);
  const query = searchQueryFrom(initial);
  const callbackUrl = `/cabins/${cabin.id}${query ? `?${query}` : ""}#reserve`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rangeError || !form.range.from || !form.range.to) return;

    createReservation.mutate({
      cabinId: cabin.id,
      startDate: toISODate(form.range.from),
      endDate: toISODate(form.range.to),
      numGuests: form.numGuests,
      hasBreakfast: form.hasBreakfast,
      observations: form.observations,
    });
  }

  function renderAction() {
    if (!settings.acceptOnlineBookings) {
      return (
        <Button type="button" size="lg" disabled className={PANEL_ACTION_CLASS}>
          Booking paused
        </Button>
      );
    }
    if (status === "loading") {
      return (
        <Button type="button" size="lg" disabled className={PANEL_ACTION_CLASS}>
          <LoadingDots label="Loading your details" />
        </Button>
      );
    }
    if (status !== "authenticated") {
      return (
        <Button asChild size="lg" className={PANEL_ACTION_CLASS}>
          <Link href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}>Sign in to reserve</Link>
        </Button>
      );
    }
    return (
      <SubmitButton
        isPending={createReservation.isPending}
        disabled={Boolean(rangeError)}
        pendingLabel="Reserving your stay"
        className={PANEL_ACTION_CLASS}
      >
        Reserve
      </SubmitButton>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <ReservationPanel
        lead={
          <div className="max-w-2xl space-y-4">
            <p className={EYEBROW_CLASS}>Reservations</p>
            <h2 className="text-4xl leading-tight font-extralight text-foreground sm:text-5xl">Choose your nights</h2>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Pick the night you arrive, then the morning you leave. Nights struck through are already taken.
            </p>
            {!settings.acceptOnlineBookings && (
              <FormMessage>Online booking is paused right now. Please contact the front desk to reserve.</FormMessage>
            )}
          </div>
        }
        idPrefix="reserve"
        cabin={cabin}
        settings={settings}
        form={form}
        booked={availability.data ?? []}
        isLoadingDates={availability.isPending}
        action={renderAction()}
      />
    </form>
  );
}

export default CabinBookingForm;
