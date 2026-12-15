import { amenitiesFor } from "@/app/_lib/helpers";

function AmenityTags({ amenities }: CabinAmenitiesProps) {
  const options = amenitiesFor(amenities);
  if (!options.length) return null;

  return (
    <ul className="grid grid-cols-2 gap-3 @2xl:grid-cols-3 @5xl:grid-cols-4">
      {options.map(({ value, label, icon: Icon }) => (
        <li
          key={value}
          className="flex h-16 items-center justify-center gap-3 border border-border bg-card px-4 text-center [--icon-accent:var(--gold)]"
        >
          <Icon className="size-5 shrink-0 text-foreground/80" />
          <span className="pt-0.5 text-[11px] leading-none font-semibold tracking-[0.2em] text-foreground uppercase">{label}</span>
        </li>
      ))}
    </ul>
  );
}

export default AmenityTags;
