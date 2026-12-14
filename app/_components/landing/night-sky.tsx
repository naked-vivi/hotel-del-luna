import HalfMoon from "@/app/_components/half-moon";
import { NIGHT_STARS } from "@/app/_lib/constants";

function NightSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-28 -z-10 h-[45%] sm:top-32">
      {NIGHT_STARS.map(({ x, y }) => (
        <svg
          key={`${x}-${y}`}
          viewBox="0 0 10 10"
          className="absolute size-2.5 text-foreground/40"
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <path d="M5 1V9M1 5H9" stroke="currentColor" strokeWidth="1" />
        </svg>
      ))}
      <HalfMoon className="absolute top-[4%] right-[10%] size-10 text-gold sm:top-[34%] sm:right-[12%] sm:size-16 lg:size-20" />
    </div>
  );
}

export default NightSky;
