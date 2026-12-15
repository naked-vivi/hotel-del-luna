"use client";

import { useQuery } from "@tanstack/react-query";
import { getAvailabilityAction } from "@/app/_lib/actions";
import { QUERY_KEYS } from "@/app/_lib/constants";

export function useCabinAvailability(cabinId: number, excludeBookingId?: number) {
  return useQuery({
    queryKey: [QUERY_KEYS.availability, cabinId, excludeBookingId ?? null],
    queryFn: () => getAvailabilityAction(cabinId, excludeBookingId),
    staleTime: 0,
  });
}
