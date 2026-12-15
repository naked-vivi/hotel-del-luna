import Image from "next/image";
import CabinFacts from "@/app/_components/cabin/cabin-facts";
import { EYEBROW_CLASS } from "@/app/_lib/constants";
import { cabinFactsFrom } from "@/app/_lib/helpers";

function CabinOverview({ cabin, settings, image }: CabinOverviewProps) {
  return (
    <section aria-labelledby="cabin-about" className="@container">
      <div className="grid border border-border bg-card @4xl:grid-cols-2">
        <div className="relative aspect-video @4xl:aspect-auto @4xl:min-h-136">
          <Image fill src={image} alt={`Inside cabin ${cabin.name}`} sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        </div>

        <div className="flex flex-col justify-center gap-10 p-8 sm:p-12">
          <div className="space-y-4">
            <p className={EYEBROW_CLASS}>The cabin</p>
            <h2 id="cabin-about" className="text-4xl leading-tight font-extralight text-foreground sm:text-5xl">
              A closer look
            </h2>
          </div>
          {cabin.description && <p className="text-[15px] leading-loose text-muted-foreground">{cabin.description}</p>}
        </div>

        <CabinFacts facts={cabinFactsFrom(cabin, settings)} className="@4xl:col-span-2" />
      </div>
    </section>
  );
}

export default CabinOverview;
