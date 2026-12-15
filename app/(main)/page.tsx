import AfterDark from "@/app/_components/landing/after-dark";
import ClosingCall from "@/app/_components/landing/closing-call";
import Faq from "@/app/_components/landing/faq";
import FeaturedCabins from "@/app/_components/landing/featured-cabins";
import GuestBook from "@/app/_components/landing/guest-book";
import Hero from "@/app/_components/landing/hero";
import PendingSectionScroll from "@/app/_components/landing/pending-section-scroll";
import HouseNumbers from "@/app/_components/landing/house-numbers";
import Showcase from "@/app/_components/landing/showcase";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <PendingSectionScroll />
      <Hero />
      <Showcase />
      <AfterDark />
      <FeaturedCabins />
      <HouseNumbers />
      <GuestBook />
      <Faq />
      <ClosingCall />
    </>
  );
}
