import { ICON_ACCENT } from "@/app/_lib/constants";

function NavIcon({ children, ...props }: IconShellProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function MoonriseIcon(props: IconProps) {
  return (
    <NavIcon {...props}>
      <path d="M7 15.5A5 5 0 0 1 17 15.5Z" fill={ICON_ACCENT} stroke={ICON_ACCENT} />
      <path d="M3 15.5H21" />
      <path d="M8 19H16" strokeOpacity={0.55} />
    </NavIcon>
  );
}

export function CalendarTickIcon(props: IconProps) {
  return (
    <NavIcon {...props}>
      <rect x="4" y="5.5" width="16" height="15" />
      <path d="M4 9.5H20M8.5 3.5V7M15.5 3.5V7" />
      <path d="M8.5 14.5L11 17L15.75 12.25" stroke={ICON_ACCENT} />
    </NavIcon>
  );
}
