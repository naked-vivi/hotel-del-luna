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

export function DoorOutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10 4H4V20H10" />
      <path d="M14 8L18 12L14 16M18 12H8.5" stroke={ICON_ACCENT} />
    </Icon>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 7H20M9 7V4H15V7" stroke={ICON_ACCENT} />
      <path d="M6.5 7L7.5 20H16.5L17.5 7M10 11V16M14 11V16" />
    </Icon>
  );
}

export function EditIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M15 4.5L19.5 9L9 19.5H4.5V15ZM12.5 7L17 11.5" />
      <path d="M4.5 19.5V15.75L8.25 19.5Z" fill={ICON_ACCENT} stroke={ICON_ACCENT} strokeWidth={1} />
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
