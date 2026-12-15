import AboutHero from "@/app/_components/about/about-hero";
import AboutIntro from "@/app/_components/about/about-intro";
import AboutStory from "@/app/_components/about/about-story";
import HousePromises from "@/app/_components/about/house-promises";
import NightTimeline from "@/app/_components/about/night-timeline";
import ClosingCall from "@/app/_components/landing/closing-call";
import { getCabins } from "@/app/_lib/data-service";

export const metadata = {
  title: "About",
  description: "The story of Hotel del Luna: a quiet house of wooden cabins by the lake, kept warm from dusk till dawn.",
  alternates: { canonical: "/about" },
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const cabins = await getCabins();

  return (
    <>
      <AboutHero />
      <AboutIntro />
      <AboutStory cabinCount={cabins.length} />
      <NightTimeline />
      <HousePromises />
      <ClosingCall />
    </>
  );
}
