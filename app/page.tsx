import AfterDark from "@/app/_components/landing/after-dark";
import ClosingCall from "@/app/_components/landing/closing-call";
import FeaturedCabins from "@/app/_components/landing/featured-cabins";
import GuestNotes from "@/app/_components/landing/guest-notes";
import Hero from "@/app/_components/landing/hero";
import HouseNumbers from "@/app/_components/landing/house-numbers";
import Showcase from "@/app/_components/landing/showcase";

export default function Page() {
  return (
    <>
      <Hero />
      <Showcase />
      <AfterDark />
      <FeaturedCabins />
      <HouseNumbers />
      <GuestNotes />
      <ClosingCall />
    </>
  );
}
