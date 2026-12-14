"use client";

import Link from "next/link";
import CloudedMoon from "@/app/_components/clouded-moon";
import { Button } from "@/app/_components/ui/button";
import { EYEBROW_CLASS, PAGE_CONTAINER_CLASS } from "@/app/_lib/constants";

export default function Error({ retry }: ErrorPageProps) {
  return (
    <div role="alert" className={`${PAGE_CONTAINER_CLASS} flex min-h-[50svh] flex-col items-center justify-center gap-8 text-center`}>
      <CloudedMoon className="w-full max-w-72" />
      <div className="space-y-3">
        <p className={EYEBROW_CLASS}>Something went wrong</p>
        <h1 className="text-3xl leading-tight font-extralight text-foreground sm:text-4xl">This page is in the fog</h1>
        <p className="max-w-[48ch] text-sm text-muted-foreground">
          We could not load this page just now. Try again in a moment.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => retry()}>
          Try again
        </Button>
        <Button asChild>
          <Link href="/">Back to the lobby</Link>
        </Button>
      </div>
    </div>
  );
}
