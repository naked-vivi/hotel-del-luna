import Image from "next/image";

function NightMoment({ moment }: NightMomentProps) {
  const { time, title, description, image, alt } = moment;

  return (
    <li className="space-y-5 lg:even:mt-20">
      <p className="text-4xl font-extralight text-gold tabular-nums">{time}</p>
      <div className="relative aspect-3/4">
        <Image fill src={image} alt={alt} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </div>
      <h3 className="pt-1 text-xl font-light text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </li>
  );
}

export default NightMoment;
