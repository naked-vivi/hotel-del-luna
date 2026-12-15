"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { onlineCheckInAction } from "@/app/_lib/actions";
import { QUERY_KEYS } from "@/app/_lib/constants";

export function useOnlineCheckIn() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (input: CheckInInput) => {
      const result = await onlineCheckInAction(input);
      if (!result.ok) throw new Error(result.error);
    },
    onSuccess: (_data, input) => {
      toast.success("You are checked in online", {
        description: `The front desk expects you around ${input.arrivalTime}. Your key will be waiting.`,
      });
      router.push(`/account/reservations/${input.bookingId}`);
      router.refresh();
    },
    onError: (error) => {
      toast.error("We couldn't check you in", { description: error.message });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reservations });
    },
  });
}
