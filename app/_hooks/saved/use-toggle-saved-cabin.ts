"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { toggleSavedCabinAction } from "@/app/_lib/actions";
import { QUERY_KEYS } from "@/app/_lib/constants";

export function useToggleSavedCabin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ cabinId, save }: ToggleSavedVariables) => {
      const result = await toggleSavedCabinAction({ cabinId, save });
      if (!result.ok) throw new Error(result.error);
    },
    onMutate: async ({ cabinId, save }) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.savedCabins });
      const previous = queryClient.getQueryData<number[]>(QUERY_KEYS.savedCabins);
      queryClient.setQueryData<number[]>(QUERY_KEYS.savedCabins, (current = []) =>
        save ? [cabinId, ...current.filter((id) => id !== cabinId)] : current.filter((id) => id !== cabinId)
      );
      return { previous };
    },
    onError: (error, _variables, context) => {
      queryClient.setQueryData(QUERY_KEYS.savedCabins, context?.previous);
      toast.error("We couldn't update your saved cabins", { description: error.message });
    },
    onSuccess: (_data, { cabinName, save }) => {
      if (save) toast.success(`Cabin ${cabinName} saved`, { description: "Find it under Saved cabins in your guest area." });
      else toast.success(`Cabin ${cabinName} removed from your saved cabins`);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.savedCabins });
    },
  });
}
