import Image from "next/image";
import { cn } from "cn";

function ShowcaseItem({ place, className, imageClassName }: ShowcaseItemProps) {
  return (
    <figure className={cn("space-y-5", className)}>
      <div className={cn("relative border border-border", imageClassName)}>
        <Image fill src={place.image} alt={place.alt} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <figcaption className="space-y-2">
        <h3 className="text-2xl font-light text-foreground">{place.title}</h3>
        <p className="max-w-[46ch] text-sm leading-relaxed text-muted-foreground">{place.description}</p>
      </figcaption>
    </figure>
  );
}

export default ShowcaseItem;
