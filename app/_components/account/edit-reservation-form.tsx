"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import ReservationPanel from "@/app/_components/cabin/reservation-panel";
import SubmitButton from "@/app/_components/submit-button";
import { useCabinAvailability } from "@/app/_hooks/cabins/use-cabin-availability";
import { useStayForm } from "@/app/_hooks/reservations/use-stay-form";
import { useUpdateReservation } from "@/app/_hooks/reservations/use-update-reservation";
import { LABEL_CLASS, PANEL_ACTION_CLASS } from "@/app/_lib/constants";
import { stayRangeError, stayRangeFrom, toISODate } from "@/app/_lib/helpers";

function EditReservationForm({ reservation, settings }: EditReservationFormProps) {
  const availability = useCabinAvailability(reservation.cabinId, reservation.id);
  const updateReservation = useUpdateReservation();
  const form = useStayForm({
    range: stayRangeFrom(reservation),
    numGuests: reservation.numGuests,
    hasBreakfast: reservation.hasBreakfast,
    observations: reservation.observations ?? "",
  });
  const rangeError = stayRangeError(form.range, settings);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rangeError || !form.range.from || !form.range.to) return;

    updateReservation.mutate({
      bookingId: reservation.id,
      cabinId: reservation.cabinId,
      startDate: toISODate(form.range.from),
      endDate: toISODate(form.range.to),
      numGuests: form.numGuests,
      hasBreakfast: form.hasBreakfast,
      observations: form.observations,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <ReservationPanel
        idPrefix="edit"
        cabin={reservation.cabins}
        settings={settings}
        form={form}
        booked={availability.data ?? []}
        isLoadingDates={availability.isPending}
        action={
          <SubmitButton
            isPending={updateReservation.isPending}
            disabled={Boolean(rangeError)}
            pendingLabel="Saving your changes"
            className={PANEL_ACTION_CLASS}
          >
            Save changes
          </SubmitButton>
        }
      />
      <div className="flex justify-end">
        <Link href="/account/reservations" className={`${LABEL_CLASS} transition-colors hover:text-gold`}>
          Keep it as it is
        </Link>
      </div>
    </form>
  );
}

export default EditReservationForm;
