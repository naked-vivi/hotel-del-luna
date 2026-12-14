import { SKY_SUN } from "@/app/_lib/constants";

function SkySun({ className }: ClassNameProps) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="sun-halo">
          <stop offset="0%" stopColor={SKY_SUN.halo} stopOpacity="0.75" />
          <stop offset="40%" stopColor={SKY_SUN.haloOuter} stopOpacity="0.28" />
          <stop offset="100%" stopColor={SKY_SUN.haloOuter} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sun-disc">
          <stop offset="0%" stopColor={SKY_SUN.core} />
          <stop offset="75%" stopColor={SKY_SUN.mid} />
          <stop offset="100%" stopColor={SKY_SUN.edge} />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill="url(#sun-halo)" />
      <circle cx="60" cy="60" r="19" fill="url(#sun-disc)" />
    </svg>
  );
}

export default SkySun;
