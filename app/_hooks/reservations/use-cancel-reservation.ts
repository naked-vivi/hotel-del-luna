"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cancelReservationAction } from "@/app/_lib/actions";
import { QUERY_KEYS } from "@/app/_lib/constants";

export function useCancelReservation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reservation: Reservation) => {
      const result = await cancelReservationAction(reservation.id, reservation.cabinId);
      if (!result.ok) throw new Error(result.error);
    },
    onMutate: async (reservation) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.reservations });
      const previous = queryClient.getQueryData<Reservation[]>(QUERY_KEYS.reservations);
      queryClient.setQueryData<Reservation[]>(QUERY_KEYS.reservations, (current) =>
        current?.filter((item) => item.id !== reservation.id)
      );
      return { previous };
    },
    onError: (error, _reservation, context) => {
      if (context?.previous) queryClient.setQueryData(QUERY_KEYS.reservations, context.previous);
      toast.error("The reservation is still on the books", { description: error.message });
    },
    onSuccess: (_data, reservation) => {
      toast.success("Reservation cancelled", { description: `Cabin ${reservation.cabins.name} is free for those nights again.` });
    },
    onSettled: (_data, _error, reservation) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reservations });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.availability, reservation.cabinId] });
    },
  });
}
