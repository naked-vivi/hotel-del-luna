import NightMoment from "@/app/_components/about/night-moment";
import { NIGHT_MOMENTS } from "@/app/_data/about";
import { EYEBROW_CLASS, SECTION_CONTAINER_CLASS } from "@/app/_lib/constants";

function NightTimeline() {
  return (
    <section aria-labelledby="night-title" className="dark bg-background py-24 text-foreground sm:py-32">
      <div className={SECTION_CONTAINER_CLASS}>
        <div className="mx-auto mb-16 max-w-2xl text-center sm:mb-20">
          <p className={EYEBROW_CLASS}>A night at the house</p>
          <h2 id="night-title" className="mt-4 text-3xl leading-tight font-extralight sm:text-5xl">
            From the first lamp to first light
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            The day ends early here. This is how the hours pass until morning.
          </p>
        </div>

        <ol className="grid gap-14 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
          {NIGHT_MOMENTS.map((moment) => (
            <NightMoment key={moment.time} moment={moment} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default NightTimeline;
