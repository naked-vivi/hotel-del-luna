import Link from "next/link";
import FooterColumn from "@/app/_components/footer-column";
import Logo from "@/app/_components/logo";
import NewsletterForm from "@/app/_components/newsletter-form";
import SectionLink from "@/app/_components/section-link";
import { LANDING_SECTIONS } from "@/app/_data/landing";
import { APP_NAME, APP_TAGLINE, MAIN_NAV } from "@/app/_lib/constants";

function Footer() {
  return (
    <footer className="relative z-10 border-t border-border px-4 sm:px-8 in-[body:has(#reservations)]:border-t-0">
      <div className="mx-auto grid max-w-7xl gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.5fr]">
        <div className="space-y-6">
          <Logo size="md" />
          <p className="max-w-[30ch] text-sm leading-relaxed text-muted-foreground">
            Wooden cabins among the pines, kept warm from dusk till dawn.
          </p>
        </div>

        <FooterColumn title="The house">
          {MAIN_NAV.map(({ name, href }) => (
            <li key={href}>
              <Link href={href} className="transition-colors hover:text-gold">
                {name}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Explore">
          {LANDING_SECTIONS.map(({ name, href }) => (
            <li key={href}>
              <SectionLink href={href} className="transition-colors hover:text-gold">
                {name}
              </SectionLink>
            </li>
          ))}
        </FooterColumn>

        <NewsletterForm />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 border-t border-border py-6 sm:flex-row sm:justify-between">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {APP_NAME}
        </p>
        <p className="pl-[0.32em] text-[10px] font-semibold uppercase tracking-[0.32em] text-muted-foreground">{APP_TAGLINE}</p>
      </div>
    </footer>
  );
}

export default Footer;
