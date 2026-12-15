"use client";

import CabinBookingForm from "@/app/_components/cabin/cabin-booking-form";
import { useLocationSearch } from "@/app/_hooks/shared/use-location-search";
import { parseCabinSearch } from "@/app/_lib/helpers";

function CabinBooking({ cabin, settings }: CabinBookingProps) {
  const search = useLocationSearch();
  const params = Object.fromEntries(new URLSearchParams(search));

  return (
    <div id="reserve" className="scroll-mt-28">
      <CabinBookingForm key={search} cabin={cabin} settings={settings} initial={parseCabinSearch(params)} />
    </div>
  );
}

export default CabinBooking;
