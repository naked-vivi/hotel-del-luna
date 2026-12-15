import { ICON_ACCENT } from "@/app/_lib/constants";

function Drawn({ children, ...props }: IconShellProps) {
  return (
    <svg
      viewBox="0 0 32 32"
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

export function CalendarCardIcon(props: IconProps) {
  return (
    <Drawn {...props}>
      <rect x="4.5" y="7" width="23" height="21" />
      <path d="M4.5 12H27.5M10.5 4.5V9M21.5 4.5V9" />
      <path d="M9 16.5H10.5M14 16.5H15.5M19 16.5H20.5M24 16.5H24.5M9 21.5H10.5M14 21.5H15.5M24 21.5H24.5" />
      <rect x="18.5" y="20" width="3" height="3" fill={ICON_ACCENT} stroke={ICON_ACCENT} />
    </Drawn>
  );
}

export function ReservationCardIcon(props: IconProps) {
  return (
    <Drawn {...props}>
      <path d="M7 3.5H20.5L25.5 8.5V28.5H7Z" />
      <path d="M20.5 3.5V8.5H25.5" />
      <path d="M10.5 12H19M10.5 15.5H22M10.5 19H16.5" />
      <circle cx="21" cy="23.5" r="2.5" stroke={ICON_ACCENT} />
      <path d="M21 21A2.5 2.5 0 0 1 21 26Z" fill={ICON_ACCENT} stroke="none" />
    </Drawn>
  );
}

export function WastebasketIcon(props: IconProps) {
  return (
    <Drawn {...props}>
      <path d="M5 8H27" stroke={ICON_ACCENT} />
      <path d="M7.5 8L9.5 28.5H22.5L24.5 8" />
      <path d="M12 11.5L12.75 25.5M16 11.5V25.5M20 11.5L19.25 25.5" />
    </Drawn>
  );
}

export function FountainPenIcon(props: IconProps) {
  return (
    <Drawn {...props}>
      <path d="M22.5 3.5L28.5 9.5L13 25L7 19Z" />
      <path d="M19.75 6.25L25.75 12.25" />
      <path d="M7 19L13 25L3.5 28.5Z" fill={ICON_ACCENT} fillOpacity={0.2} stroke={ICON_ACCENT} />
      <path d="M3.5 28.5L8.25 23.75" stroke={ICON_ACCENT} />
    </Drawn>
  );
}
