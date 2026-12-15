"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { submitReviewAction } from "@/app/_lib/actions";
import { QUERY_KEYS } from "@/app/_lib/constants";

export function useSubmitReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: ReviewInput) => {
      const result = await submitReviewAction(input);
      if (!result.ok) throw new Error(result.error);
    },
    onSuccess: () => {
      toast.success("Thank you for your review", {
        description: "The front desk will read it before it goes on the website.",
      });
    },
    onError: (error) => {
      toast.error("We couldn't send your review", { description: error.message });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reservations });
    },
  });
}
