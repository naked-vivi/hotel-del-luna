"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { cn } from "cn";
import NavLink from "@/app/_components/nav-link";
import UserAvatar from "@/app/_components/user-avatar";
import { NAV_TEXT_CLASS, PROTECTED_ROUTE_PREFIX } from "@/app/_lib/constants";
import { firstName } from "@/app/_lib/helpers";

function UserNav() {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  if (status === "loading") return <span aria-hidden="true" className="block h-9 w-28" />;
  if (!session?.user || session.error) return <NavLink name="Guest area" href={PROTECTED_ROUTE_PREFIX} />;

  const name = session.user.name ?? session.user.email ?? "Guest";
  const isActive = pathname.startsWith(PROTECTED_ROUTE_PREFIX);

  return (
    <Link
      href={PROTECTED_ROUTE_PREFIX}
      aria-label={`${name}, guest area`}
      aria-current={isActive ? "page" : undefined}
      className="group flex items-center gap-3 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <UserAvatar name={name} image={session.user.image} />
      <span
        className={cn(
          NAV_TEXT_CLASS,
          "max-w-36 truncate pt-0.5 transition-colors",
          isActive ? "text-gold" : "text-muted-foreground group-hover:text-foreground"
        )}
      >
        {firstName(name)}
      </span>
    </Link>
  );
}

export default UserNav;
