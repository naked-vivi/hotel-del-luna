import Image from "next/image";
import Link from "next/link";
import HalfMoon from "@/app/_components/half-moon";
import Logo from "@/app/_components/logo";
import { APP_NAME, APP_TAGLINE, LABEL_CLASS } from "@/app/_lib/constants";

function AuthShell({ image, quote, children }: AuthShellProps) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.05fr_1fr]">
      <aside className="dark relative isolate hidden overflow-hidden bg-background text-foreground lg:flex lg:flex-col lg:justify-between lg:p-14">
        <Image fill preload src={image} alt="" sizes="50vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-primary-975/70 via-primary-975/20 to-primary-975/85" />
        <Link href="/" aria-label={`${APP_NAME}, home`} className="self-start">
          <Logo size="md" tone="night" />
        </Link>
        <div className="max-w-md space-y-6">
          <HalfMoon className="size-7 text-gold" />
          <p className="text-3xl leading-snug font-extralight text-balance xl:text-4xl">{quote}</p>
          <p className={LABEL_CLASS}>{APP_TAGLINE}</p>
        </div>
      </aside>

      <div className="flex flex-col px-4 py-8 sm:px-8 lg:px-14 lg:py-10">
        <Link href="/" aria-label={`${APP_NAME}, home`} className="self-start lg:hidden">
          <Logo size="sm" />
        </Link>

        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-md space-y-10">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default AuthShell;
