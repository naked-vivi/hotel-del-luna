import Image from "next/image";
import Link from "next/link";
import bg from "@/public/bg.png";
import HalfMoon from "@/app/_components/half-moon";
import { Button } from "@/app/_components/ui/button";
import { APP_TAGLINE, EYEBROW_CLASS } from "@/app/_lib/constants";

export default function Page() {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="flex min-h-[calc(100svh-18rem)] flex-col items-center justify-center py-10 text-center"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={bg}
          fill
          sizes="100vw"
          preload
          placeholder="blur"
          className="object-cover object-[50%_45%]"
          alt="A lit wooden cabin beside a still lake at dusk, with mountains behind"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/85 via-background/55 to-background" />
      </div>

      <HalfMoon className="mb-8 size-9 text-gold" />
      <p className={`${EYEBROW_CLASS} pl-[0.32em]`}>{APP_TAGLINE}</p>
      <h1
        id="welcome-heading"
        className="mt-6 max-w-4xl text-5xl leading-[1.05] font-extralight tracking-[0.01em] text-balance text-foreground sm:text-7xl"
      >
        A quiet place to spend the night.
      </h1>
      <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-foreground/80 sm:text-base">
        Wooden cabins among the trees, each with a warm bed and a window on the night sky.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/cabins">Explore the cabins</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="bg-background/40">
          <Link href="/about">About the house</Link>
        </Button>
      </div>
    </section>
  );
}
