import Link from "next/link";
import MoonlitLetter from "@/app/_components/auth/moonlit-letter";
import { Button } from "@/app/_components/ui/button";
import { EYEBROW_CLASS } from "@/app/_lib/constants";

function ContactSent({ email, onRestart }: ContactSentProps) {
  return (
    <div role="status" className="flex flex-col items-center gap-7 border border-border bg-card px-6 py-16 text-center animate-in fade-in duration-700">
      <MoonlitLetter className="w-full max-w-60" />
      <div className="space-y-4">
        <p className={EYEBROW_CLASS}>Sent</p>
        <h2 className="text-3xl leading-tight font-extralight text-foreground sm:text-4xl">Your note is on the front desk</h2>
        <p className="mx-auto max-w-[46ch] text-[15px] leading-relaxed text-muted-foreground">
          The night staff will read it soon and reply to <span className="break-all text-foreground">{email}</span>, usually
          within a day.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="button" variant="outline" size="lg" onClick={onRestart}>
          Write another note
        </Button>
        <Button asChild size="lg">
          <Link href="/cabins">Browse the cabins</Link>
        </Button>
      </div>
    </div>
  );
}

export default ContactSent;
