import Logo from "@/app/_components/logo";
import { APP_TAGLINE } from "@/app/_lib/constants";

function Footer() {
  return (
    <footer className="relative z-10 border-t border-border px-4 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 py-8 sm:flex-row sm:justify-between">
        <Logo size="sm" />
        <p className="pl-[0.32em] text-[10px] font-semibold uppercase tracking-[0.32em] text-muted-foreground">
          {APP_TAGLINE}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
