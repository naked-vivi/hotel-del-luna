import AmenityTooltip from "@/app/_components/amenity-tooltip";
import { CARD_AMENITY_LIMIT } from "@/app/_lib/constants";
import { amenitiesFor } from "@/app/_lib/helpers";

const CHIP_CLASS =
  "flex size-9 items-center justify-center border border-border text-foreground/75 transition-colors outline-none hover:border-gold/60 hover:text-foreground focus-visible:border-ring [--icon-accent:var(--gold)]";

function CabinAmenityIcons({ amenities }: CabinAmenityIconsProps) {
  const options = amenitiesFor(amenities);
  const shown = options.slice(0, CARD_AMENITY_LIMIT);
  const hidden = options.slice(CARD_AMENITY_LIMIT);

  if (!options.length) return null;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Amenities">
      {shown.map(({ value, label, hint, icon: Icon }) => (
        <li key={value}>
          <AmenityTooltip label={label} hint={hint}>
            <span tabIndex={0} className={CHIP_CLASS}>
              <Icon aria-hidden="true" className="size-4.5" />
              <span className="sr-only">{label}</span>
            </span>
          </AmenityTooltip>
        </li>
      ))}
      {hidden.length > 0 && (
        <li>
          <AmenityTooltip label="Also in the cabin" hint={hidden.map((option) => option.label).join(", ")}>
            <span
              tabIndex={0}
              className="flex h-9 items-center border border-transparent px-2 pt-0.5 text-[10px] font-semibold tracking-[0.16em] text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:border-ring"
            >
              +{hidden.length} more
            </span>
          </AmenityTooltip>
        </li>
      )}
    </ul>
  );
}

export default CabinAmenityIcons;
