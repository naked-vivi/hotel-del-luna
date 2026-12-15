"use client";

import { useState } from "react";

export function useStayForm(initial: {
  range: StayRange;
  numGuests: number;
  hasBreakfast: boolean;
  observations: string;
}): StayForm {
  const [range, setRange] = useState<StayRange>(initial.range);
  const [numGuests, setNumGuests] = useState(initial.numGuests);
  const [hasBreakfast, setHasBreakfast] = useState(initial.hasBreakfast);
  const [observations, setObservations] = useState(initial.observations);

  return {
    range,
    setRange,
    numGuests,
    setNumGuests,
    hasBreakfast,
    setHasBreakfast,
    observations,
    setObservations,
  };
}
