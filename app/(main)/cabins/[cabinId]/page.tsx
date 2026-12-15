import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "cn";
import CabinNumber from "@/app/_components/cabin-number";
import CabinPrice from "@/app/_components/cabin-price";
import CabinBooking from "@/app/_components/cabin/cabin-booking";
import CabinComforts from "@/app/_components/cabin/cabin-comforts";
import CabinOverview from "@/app/_components/cabin/cabin-overview";
import CabinReviews from "@/app/_components/cabin/cabin-reviews";
import ImageCarousel from "@/app/_components/image-carousel";
import SaveCabinButton from "@/app/_components/saved/save-cabin-button";
import { getCabin, getCabins, getSettings } from "@/app/_lib/data-service";
import { APP_NAME, EYEBROW_CLASS, LABEL_CLASS, PAGE_CONTAINER_CLASS, TAG_CLASS } from "@/app/_lib/constants";
import { cabinImages, cabinMetaDescription, formatCurrency } from "@/app/_lib/helpers";

export const revalidate = 300;

export async function generateMetadata({ params }: CabinPageProps): Promise<Metadata> {
  const { cabinId } = await params;
  const cabin = await getCabin(Number(cabinId));
  if (!cabin) return { title: "Cabin not found" };

  const title = `Cabin ${cabin.name}`;
  const shareTitle = `${title} | ${APP_NAME}`;
  const description = cabinMetaDescription(cabin);
  const images = [{ url: cabin.image, alt: `Cabin ${cabin.name} at ${APP_NAME}` }];

  return {
    title,
    description,
    alternates: { canonical: `/cabins/${cabin.id}` },
    openGraph: { type: "website", siteName: APP_NAME, title: shareTitle, description, images, url: `/cabins/${cabin.id}` },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}

export async function generateStaticParams(): Promise<{ cabinId: string }[]> {
  const cabins = await getCabins();
  return cabins.map((cabin) => ({ cabinId: String(cabin.id) }));
}

export default async function Page({ params }: CabinPageProps) {
  const { cabinId } = await params;
  const [cabin, settings] = await Promise.all([getCabin(Number(cabinId)), getSettings()]);
  if (!cabin) notFound();

  const images = cabinImages(cabin);

  return (
    <div className={cn(PAGE_CONTAINER_CLASS, "space-y-24")}>
      <div className="space-y-10">
        <Link href="/cabins" className={cn(LABEL_CLASS, "inline-flex transition-colors hover:text-gold")}>
          &larr; All cabins
        </Link>

        <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-5">
            <p className={EYEBROW_CLASS}>Cabin</p>
            <h1 className="text-6xl leading-none text-foreground sm:text-8xl">
              <CabinNumber name={cabin.name} />
            </h1>
            <ul className="flex flex-wrap gap-2">
              {cabin.discount > 0 && (
                <li className={cn(TAG_CLASS, "bg-gold/10 text-gold")}>{formatCurrency(cabin.discount)} off each night</li>
              )}
              <li
                className={cn(
                  TAG_CLASS,
                  settings.acceptOnlineBookings
                    ? "bg-status-success-bg text-status-success"
                    : "bg-status-warning-bg text-status-warning"
                )}
              >
                {settings.acceptOnlineBookings ? "Taking reservations" : "Booking paused"}
              </li>
              <li className={cn(TAG_CLASS, "text-muted-foreground")}>Pay on arrival</li>
            </ul>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <CabinPrice regularPrice={cabin.regularPrice} discount={cabin.discount} className="text-3xl" />
            <div className="flex flex-wrap gap-3">
              <SaveCabinButton cabinId={cabin.id} cabinName={cabin.name} variant="outline" />
              <a
                href="#reserve"
                className="inline-flex h-11 items-center justify-center bg-primary px-7 text-[11px] font-semibold tracking-[0.2em] text-primary-foreground uppercase transition-colors hover:bg-primary/80"
              >
                Check dates
              </a>
            </div>
          </div>
        </header>

        <ImageCarousel
          images={images}
          alt={`Cabin ${cabin.name}`}
          sizes="(min-width: 1280px) 1216px, 100vw"
          className="aspect-4/3 sm:aspect-video lg:aspect-21/9"
          preload
          showCount
        />
      </div>

      <CabinOverview cabin={cabin} settings={settings} image={images[1] ?? images[0]} />

      <CabinComforts cabin={cabin} settings={settings} />

      <CabinReviews cabinId={cabin.id} />

      <CabinBooking cabin={cabin} settings={settings} />
    </div>
  );
}
