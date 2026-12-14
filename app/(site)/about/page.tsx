import Image from "next/image";
import Link from "next/link";
import about1 from "@/public/about-1.jpg";
import about2 from "@/public/about-2.jpg";
import PageHeader from "@/app/_components/page-header";
import SectionHeading from "@/app/_components/section-heading";
import { Button } from "@/app/_components/ui/button";
import { getCabins } from "@/app/_lib/data-service";

export const metadata = {
  title: "About",
};

export const revalidate = 86400;

const IMAGE_SIZES = "(min-width: 1280px) 460px, (min-width: 1024px) 40vw, (min-width: 640px) 576px, calc(100vw - 32px)";

export default async function Page() {
  const cabins = await getCabins();

  return (
    <>
      <PageHeader
        eyebrow="About the house"
        title="A hotel that wakes at dusk"
        description="Hotel del Luna takes its name from the moon. It is a quiet place among the trees, made for resting once the day is done."
      />

      <div className="grid grid-cols-1 items-center gap-y-12 text-[15px] leading-relaxed text-muted-foreground sm:gap-y-16 lg:grid-cols-5 lg:gap-x-16 lg:gap-y-24">
        <div className="min-w-0 lg:col-span-3">
          <SectionHeading eyebrow="The cabins" title={`${cabins.length} cabins among the trees`} />
          <div className="space-y-5">
            <p>
              Each cabin has its own number, a warm bed and a window on the night sky. Some have a fireplace, some a hot
              tub on the deck. All of them are quiet.
            </p>
            <p>
              Spend the evening by the fire pit, walk the forest paths, or stay in and listen to the trees. We keep the
              lamps lit until morning.
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl border border-border lg:col-span-2 lg:max-w-none">
          <Image src={about1} loading="eager" className="h-auto w-full" sizes={IMAGE_SIZES} alt="Guests around a fire pit in front of a cabin" />
        </div>

        <div className="order-4 mx-auto w-full max-w-xl border border-border lg:order-3 lg:col-span-2 lg:max-w-none">
          <Image src={about2} className="h-auto w-full" sizes={IMAGE_SIZES} alt="Friends in the snow outside a lit cabin" />
        </div>

        <div className="order-3 min-w-0 lg:order-4 lg:col-span-3">
          <SectionHeading eyebrow="The house" title="Kept by a small night staff" />
          <div className="space-y-5">
            <p>
              Hotel del Luna is looked after by a small team at the front desk. We are here through the night if you
              need anything, and we remember the guests who come back.
            </p>
            <p>Come for one night or stay a while. We will hold the cabin for you.</p>
          </div>
          <Button asChild size="lg" className="mt-8">
            <Link href="/cabins">Explore the cabins</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
