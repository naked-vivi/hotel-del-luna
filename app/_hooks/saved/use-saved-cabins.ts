"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { getSavedCabinIdsAction } from "@/app/_lib/actions";
import { QUERY_KEYS, QUERY_STALE_TIME_MS } from "@/app/_lib/constants";

export function useSavedCabins(initialIds?: number[]) {
  const { status } = useSession();

  return useQuery({
    queryKey: QUERY_KEYS.savedCabins,
    queryFn: () => getSavedCabinIdsAction(),
    enabled: status === "authenticated",
    initialData: initialIds,
    staleTime: QUERY_STALE_TIME_MS,
  });
}
