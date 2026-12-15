import AmenityTags from "@/app/_components/cabin/amenity-tags";
import StayTicket from "@/app/_components/cabin/stay-ticket";
import { EYEBROW_CLASS } from "@/app/_lib/constants";

function CabinComforts({ cabin, settings }: CabinComfortsProps) {
  return (
    <section aria-labelledby="cabin-stay" className="space-y-12 @container">
      <div className="space-y-3">
        <p className={EYEBROW_CLASS}>Good to know</p>
        <h2 id="cabin-stay" className="text-4xl leading-tight font-extralight text-foreground sm:text-5xl">
          Your stay at a glance
        </h2>
      </div>

      <StayTicket cabin={cabin} settings={settings} />

      <div className="space-y-5">
        <p className={EYEBROW_CLASS}>In the cabin</p>
        <AmenityTags amenities={cabin.amenities ?? []} />
      </div>
    </section>
  );
}

export default CabinComforts;
