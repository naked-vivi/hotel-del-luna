"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createReservationAction } from "@/app/_lib/actions";
import { QUERY_KEYS } from "@/app/_lib/constants";

export function useCreateReservation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (input: ReservationInput) => {
      const result = await createReservationAction(input);
      if (!result.ok) throw new Error(result.error);
      return result.data;
    },
    onSuccess: ({ bookingId }) => {
      router.push(`/account/reservations/${bookingId}/confirmed`);
      router.refresh();
    },
    onError: (error) => {
      toast.error("We couldn't reserve those dates", { description: error.message });
    },
    onSettled: (_data, _error, input) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reservations });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.availability, input.cabinId] });
    },
  });
}
