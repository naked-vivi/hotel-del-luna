"use client";

import { useQuery } from "@tanstack/react-query";
import { getReservationsAction } from "@/app/_lib/actions";
import { QUERY_KEYS } from "@/app/_lib/constants";

export function useReservations(initialReservations: Reservation[]) {
  return useQuery({
    queryKey: QUERY_KEYS.reservations,
    queryFn: () => getReservationsAction(),
    initialData: initialReservations,
  });
}
