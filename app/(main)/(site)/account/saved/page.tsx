import Link from "next/link";
import PageHeader from "@/app/_components/page-header";
import SavedCabinList from "@/app/_components/saved/saved-cabin-list";
import { Button } from "@/app/_components/ui/button";
import { getCabins, getSavedCabinIds } from "@/app/_lib/data-service";
import { requireSessionUser } from "@/app/_lib/session";

export const metadata = {
  title: "Saved cabins",
};

export default async function Page() {
  const user = await requireSessionUser("/account/saved");
  const [savedIds, cabins] = await Promise.all([getSavedCabinIds(user.accessToken), getCabins()]);
  const saved = savedIds.flatMap((id) => cabins.filter((cabin) => cabin.id === id));

  return (
    <>
      <PageHeader
        eyebrow="Guest area"
        title="Saved cabins"
        description="The cabins you keep coming back to, ready when you are."
        actions={
          <Button asChild variant="outline">
            <Link href="/cabins">Browse all cabins</Link>
          </Button>
        }
      />
      <SavedCabinList cabins={saved} initialIds={savedIds} />
    </>
  );
}
