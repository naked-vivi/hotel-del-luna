"use client";

import Link from "next/link";
import CabinCard from "@/app/_components/cabin-card";
import EmptyState from "@/app/_components/empty-state";
import VacantCabins from "@/app/_components/vacant-cabins";
import { Button } from "@/app/_components/ui/button";
import { useSavedCabins } from "@/app/_hooks/saved/use-saved-cabins";

function SavedCabinList({ cabins, initialIds }: SavedCabinListProps) {
  const { data: savedIds = initialIds } = useSavedCabins(initialIds);
  const visible = cabins.filter((cabin) => savedIds.includes(cabin.id));

  if (!visible.length) {
    return (
      <EmptyState
        title="No saved cabins yet"
        drawing={<VacantCabins className="w-full max-w-64" />}
        action={
          <Button asChild>
            <Link href="/cabins">Explore the cabins</Link>
          </Button>
        }
      >
        Tap the heart on any cabin to keep it here for another night.
      </EmptyState>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
      {visible.map((cabin, index) => (
        <CabinCard key={cabin.id} cabin={cabin} eager={index < 2} />
      ))}
    </div>
  );
}

export default SavedCabinList;
