import CabinsHero from "@/app/_components/cabins-hero";
import ResultsScroll from "@/app/_components/search/results-scroll";
import SearchSummary from "@/app/_components/search/search-summary";
import StaySearch from "@/app/_components/search/stay-search";
import CabinList from "@/app/_components/ui/cabin-list";
import { getCabins, getFreeCabinIds } from "@/app/_lib/data-service";
import { PAGE_CONTAINER_CLASS, RESULTS_ANCHOR_ID } from "@/app/_lib/constants";
import { cabinsForGuests, parseCabinSearch, searchQueryFrom } from "@/app/_lib/helpers";

export const metadata = {
  title: "Cabins",
  description: "Wooden cabins among the pines. Choose your dates and see which cabins are free.",
  alternates: { canonical: "/cabins" },
};

export default async function Page({ searchParams }: CabinsPageProps) {
  const search = parseCabinSearch(await searchParams);
  const fitting = cabinsForGuests(await getCabins(), search.guests);
  const freeIds = search.from && search.to ? await getFreeCabinIds(fitting, search.from, search.to) : null;
  const cabins = freeIds ? fitting.filter((cabin) => freeIds.includes(cabin.id)) : fitting;
  const query = searchQueryFrom(search);

  return (
    <>
      <CabinsHero />

      <div className={PAGE_CONTAINER_CLASS}>
        <div
          id={RESULTS_ANCHOR_ID}
          className="mb-10 flex scroll-mt-24 flex-col gap-8 border-b border-border pb-8 xl:flex-row xl:items-end xl:justify-between"
        >
          <ResultsScroll query={query} />
          <SearchSummary search={search} count={cabins.length} />
          <div className="xl:w-176">
            <StaySearch key={query} variant="bar" initial={search} />
          </div>
        </div>

        <CabinList cabins={cabins} searchQuery={query} isSearching={Boolean(query)} />
      </div>
    </>
  );
}
