import Link from "next/link";
import HeaderFrame from "@/app/_components/header-frame";
import Logo from "@/app/_components/logo";
import ModeToggle from "@/app/_components/mode-toggle";
import Navigation from "@/app/_components/navigation";
import { APP_NAME } from "@/app/_lib/constants";

function Header() {
  return (
    <HeaderFrame>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 sm:py-5">
        <Link href="/" aria-label={`${APP_NAME}, home`} className="shrink-0">
          <Logo size="sm" className="sm:hidden" />
          <Logo size="md" className="hidden sm:inline-flex" />
        </Link>
        <div className="order-last flex w-full justify-center sm:order-0 sm:w-auto sm:flex-1 sm:justify-end">
          <Navigation />
        </div>
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="hidden h-8 w-px bg-border sm:block" />
          <ModeToggle />
        </div>
      </div>
    </HeaderFrame>
  );
}

export default Header;
