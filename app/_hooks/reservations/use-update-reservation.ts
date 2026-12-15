"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { updateReservationAction } from "@/app/_lib/actions";
import { QUERY_KEYS } from "@/app/_lib/constants";

export function useUpdateReservation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (input: ReservationUpdate) => {
      const result = await updateReservationAction(input);
      if (!result.ok) throw new Error(result.error);
    },
    onSuccess: () => {
      toast.success("Reservation updated", { description: "Your new details are saved with the front desk." });
      router.push("/account/reservations");
      router.refresh();
    },
    onError: (error) => {
      toast.error("We couldn't save those changes", { description: error.message });
    },
    onSettled: (_data, _error, input) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reservations });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.availability, input.cabinId] });
    },
  });
}
