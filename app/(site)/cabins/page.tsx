import { Suspense } from "react";
import CabinList from "@/app/_components/ui/cabin-list";
import Filter from "@/app/_components/filter";
import PageHeader from "@/app/_components/page-header";
import PageLoader from "@/app/_components/page-loader";

export const revalidate = 3600;

export const metadata = {
  title: "Cabins",
};

export default async function Page({ searchParams }: CabinsPageProps) {
  const { capacity } = await searchParams;
  const filter = typeof capacity === "string" ? capacity : "all";

  return (
    <>
      <PageHeader
        eyebrow="Accommodation"
        title="Our cabins"
        description="Wooden cabins among the trees, each with a warm bed, a quiet room and a window on the night sky. Choose by how many of you are coming."
        actions={<Filter />}
      />

      <Suspense fallback={<PageLoader message="Lighting the cabins" />} key={filter}>
        <CabinList filter={filter} />
      </Suspense>
    </>
  );
}
