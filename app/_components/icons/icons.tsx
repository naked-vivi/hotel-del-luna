import { ICON_ACCENT } from "@/app/_lib/constants";

function Icon({ children, ...props }: IconShellProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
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

export function CloseIcon(props: IconProps) {
  return <Icon {...props}><path d="M6 6L18 18M18 6L6 18" /></Icon>;
}

export function CheckIcon(props: IconProps) {
  return <Icon {...props}><path d="M5 12.5L10 17.5L19 7" /></Icon>;
}

export function ChevronDownIcon(props: IconProps) {
  return <Icon {...props}><path d="M6 9.5L12 15.5L18 9.5" /></Icon>;
}

export function ChevronLeftIcon(props: IconProps) {
  return <Icon {...props}><path d="M14.5 6L8.5 12L14.5 18" /></Icon>;
}

export function ChevronRightIcon(props: IconProps) {
  return <Icon {...props}><path d="M9.5 6L15.5 12L9.5 18" /></Icon>;
}

export function ArrowRightIcon(props: IconProps) {
  return <Icon {...props}><path d="M4 12H19M14 7L19 12L14 17" /></Icon>;
}

export function ArrowUpIcon(props: IconProps) {
  return <Icon {...props}><path d="M12 19V5M7 10L12 5L17 10" /></Icon>;
}

export function ViewIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 12C5 7.75 8.4 5.75 12 5.75S19 7.75 21.5 12C19 16.25 15.6 18.25 12 18.25S5 16.25 2.5 12Z" />
      <circle cx="12" cy="12" r="3" stroke={ICON_ACCENT} />
      <path d="M12 9A3 3 0 0 1 12 15Z" fill={ICON_ACCENT} stroke="none" />
    </Icon>
  );
}

export function EyeClosedIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 8.25C5.5 11.75 8.5 13.5 12 13.5S18.5 11.75 21 8.25" />
      <path d="M6 12L4.5 14.25M10 13.35L9.5 16M14 13.35L14.5 16M18 12L19.5 14.25" stroke={ICON_ACCENT} />
    </Icon>
  );
}

export function MoreIcon(props: IconProps) {
  return (
    <Icon {...props} stroke="none">
      <rect x="4" y="11" width="2.5" height="2.5" fill="currentColor" />
      <rect x="10.75" y="11" width="2.5" height="2.5" fill="currentColor" />
      <rect x="17.5" y="11" width="2.5" height="2.5" fill="currentColor" />
    </Icon>
  );
}

export function PlusIcon(props: IconProps) {
  return <Icon {...props}><path d="M12 5V19M5 12H19" /></Icon>;
}

export function AreaIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15" />
      <rect x="9.5" y="9.5" width="5" height="5" fill={ICON_ACCENT} stroke="none" />
    </Icon>
  );
}

export function MinusIcon(props: IconProps) {
  return <Icon {...props}><path d="M5 12H19" /></Icon>;
}

export function HeartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 20L4.4 12.4A4.6 4.6 0 0 1 11 6L12 7L13 6A4.6 4.6 0 0 1 19.6 12.4Z" />
    </Icon>
  );
}

export function PrinterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 9V3.5H17V9" />
      <rect x="3.5" y="9" width="17" height="8" />
      <rect x="7" y="14" width="10" height="6.5" className="fill-background" />
      <rect x="16" y="11" width="2" height="1.5" fill={ICON_ACCENT} stroke="none" />
    </Icon>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 4V15M7.5 10.5L12 15L16.5 10.5" />
      <path d="M4.5 16V20H19.5V16" />
    </Icon>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="6" width="17" height="12.5" />
      <path d="M3.5 6.5L12 13L20.5 6.5" />
    </Icon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12L15 14" stroke={ICON_ACCENT} />
    </Icon>
  );
}

export function KeyIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="7" cy="12" r="3.5" stroke={ICON_ACCENT} />
      <path d="M7 8.5A3.5 3.5 0 0 1 7 15.5Z" fill={ICON_ACCENT} stroke="none" />
      <path d="M10.5 12H21M17 12V15M20 12V14.5" />
    </Icon>
  );
}

export function CupIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.5 10H15.5V15.5A4 4 0 0 1 11.5 19.5H8.5A4 4 0 0 1 4.5 15.5Z" />
      <path d="M15.5 11.5H17.25A2.25 2.25 0 0 1 17.25 16H15.5" />
      <path d="M8 3.5V7M12 3.5V7" stroke={ICON_ACCENT} />
    </Icon>
  );
}

export function DoorOutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10 4H4V20H10" />
      <path d="M14 8L18 12L14 16M18 12H8.5" stroke={ICON_ACCENT} />
    </Icon>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="4" stroke={ICON_ACCENT} />
      <circle cx="12" cy="12" r="2" fill={ICON_ACCENT} stroke="none" />
      <path d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.3 5.3L7 7M17 17L18.7 18.7M5.3 18.7L7 17M17 7L18.7 5.3" />
    </Icon>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 4.5A7.5 7.5 0 0 1 12 19.5Z" fill={ICON_ACCENT} stroke="none" />
    </Icon>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.5 20.5V18.5C4.5 15.75 7.5 14 12 14S19.5 15.75 19.5 18.5V20.5" />
      <rect x="13.5" y="16.5" width="3.5" height="2" fill={ICON_ACCENT} stroke="none" />
    </Icon>
  );
}

export function PanelLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="4.5" width="18" height="15" />
      <path d="M9.5 4.5V19.5" />
      <rect x="5" y="7" width="2.5" height="2.5" fill={ICON_ACCENT} stroke="none" />
    </Icon>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="10.5" cy="10.5" r="6.25" />
      <path d="M15.25 15.25L20.5 20.5" />
    </Icon>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="5.5" width="17" height="15" />
      <path d="M3.5 10H20.5M8 3V7.5M16 3V7.5" />
      <rect x="13.5" y="13.5" width="3" height="3" fill={ICON_ACCENT} stroke="none" />
    </Icon>
  );
}

export function BedIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 5.5V19.5M3 15H21V19.5M21 15V12.5C21 11.4 20.1 10.5 19 10.5H10.5V15" />
      <path d="M5.25 11.5H8.25V14H5.25Z" fill={ICON_ACCENT} stroke={ICON_ACCENT} strokeWidth={1} />
    </Icon>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="9" cy="8" r="3.25" />
      <path d="M2.5 20V18.5C2.5 16 5 14.25 9 14.25S15.5 16 15.5 18.5V20" />
      <path d="M15.5 4.9A3.25 3.25 0 0 1 15.5 11.1M18 14.6C20.1 15.2 21.5 16.6 21.5 18.5V20" stroke={ICON_ACCENT} />
    </Icon>
  );
}
