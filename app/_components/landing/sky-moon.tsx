import { SKY_MOON } from "@/app/_lib/constants";

function SkyMoon({ className }: ClassNameProps) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="moon-halo">
          <stop offset="0%" stopColor={SKY_MOON.halo} stopOpacity="0.32" />
          <stop offset="45%" stopColor={SKY_MOON.halo} stopOpacity="0.10" />
          <stop offset="100%" stopColor={SKY_MOON.halo} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moon-disc" cx="42%" cy="40%">
          <stop offset="0%" stopColor={SKY_MOON.light} />
          <stop offset="70%" stopColor={SKY_MOON.mid} />
          <stop offset="100%" stopColor={SKY_MOON.edge} />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill="url(#moon-halo)" />
      <circle cx="60" cy="60" r="21" fill="url(#moon-disc)" />
      <circle cx="53" cy="55" r="4.5" fill={SKY_MOON.crater} opacity="0.35" />
      <circle cx="66" cy="66" r="3" fill={SKY_MOON.crater} opacity="0.3" />
      <circle cx="64" cy="52" r="2" fill={SKY_MOON.crater} opacity="0.3" />
    </svg>
  );
}

export default SkyMoon;
