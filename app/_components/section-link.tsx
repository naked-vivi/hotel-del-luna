"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { rememberSection, scrollToSection, sectionIdFrom } from "@/app/_lib/section-scroll";

function SectionLink({ href, className, children }: SectionLinkProps) {
  const pathname = usePathname();
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const id = sectionIdFrom(href);
    if (!id || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (pathname === "/" && scrollToSection(id)) return;
    rememberSection(id);
    router.push("/", { scroll: true });
  }

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}

export default SectionLink;
