import CabinCard from "@/app/_components/cabin-card";
import EmptyState from "@/app/_components/empty-state";
import VacantCabins from "@/app/_components/vacant-cabins";
import { getCabins } from "@/app/_lib/data-service";
import { filterCabinsByCapacity } from "@/app/_lib/helpers";

async function CabinList({ filter }: CabinListProps) {
  const cabins = await getCabins();
  const displayedCabins = filterCabinsByCapacity(cabins, filter);

  if (!displayedCabins.length) {
    return (
      <EmptyState title="No cabins for this group size" drawing={<VacantCabins className="w-full max-w-64" />}>
        Try another group size, or come back soon. We add cabins from time to time.
      </EmptyState>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {displayedCabins.map((cabin, index) => (
        <CabinCard cabin={cabin} eager={index < 3} key={cabin.id} />
      ))}
    </div>
  );
}

export default CabinList;
