import SkyMoon from "@/app/_components/landing/sky-moon";
import SkySun from "@/app/_components/landing/sky-sun";

function HeroSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 px-4 sm:px-8">
      <div className="relative mx-auto max-w-7xl">
        <div className="absolute top-[150px] left-12 size-24 -translate-x-1/2 -translate-y-1/2 sm:left-[61px] sm:size-28">
          <SkySun className="size-full dark:hidden" />
          <SkyMoon className="hidden size-full dark:block" />
        </div>
      </div>
    </div>
  );
}

export default HeroSky;
