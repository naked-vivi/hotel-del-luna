import Link from "next/link";
import CabinCard from "@/app/_components/cabin-card";
import EmptyState from "@/app/_components/empty-state";
import VacantCabins from "@/app/_components/vacant-cabins";
import { Button } from "@/app/_components/ui/button";
import { CAROUSEL_AUTOPLAY_MS, CAROUSEL_STAGGER_MS } from "@/app/_lib/constants";

function CabinList({ cabins, searchQuery, isSearching = false }: CabinListProps) {
  if (!cabins.length) {
    return (
      <EmptyState
        title={isSearching ? "No cabins free for that search" : "No cabins to show yet"}
        drawing={<VacantCabins className="w-full max-w-64" />}
        action={
          isSearching && (
            <Button asChild variant="outline">
              <Link href="/cabins" scroll={false}>
                Clear the search
              </Link>
            </Button>
          )
        }
      >
        {isSearching
          ? "Every cabin that fits is taken on those nights. Try other dates, or fewer guests."
          : "Come back soon. We add cabins from time to time."}
      </EmptyState>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {cabins.map((cabin, index) => (
        <CabinCard
          key={cabin.id}
          cabin={cabin}
          eager={index < 2}
          searchQuery={searchQuery}
          autoplayMs={CAROUSEL_AUTOPLAY_MS + (index % 4) * CAROUSEL_STAGGER_MS}
        />
      ))}
    </div>
  );
}

export default CabinList;
