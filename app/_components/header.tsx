import Link from "next/link";
import HeaderFrame from "@/app/_components/header-frame";
import HeaderSearch from "@/app/_components/header-search";
import Logo from "@/app/_components/logo";
import NavLink from "@/app/_components/nav-link";
import SiteMenu from "@/app/_components/site-menu";
import { APP_NAME } from "@/app/_lib/constants";

function Header() {
  return (
    <HeaderFrame>
      <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-6">
        <Link href="/" aria-label={`${APP_NAME}, home`} className="shrink-0">
          <Logo size="sm" className="sm:hidden" />
          <Logo size="md" className="hidden sm:inline-flex" />
        </Link>
        <HeaderSearch />
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden sm:block">
            <NavLink name="Guest area" href="/account" />
          </div>
          <SiteMenu />
        </div>
      </div>
    </HeaderFrame>
  );
}

export default Header;
