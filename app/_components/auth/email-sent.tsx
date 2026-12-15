import Link from "next/link";
import MoonlitLetter from "@/app/_components/auth/moonlit-letter";
import HalfMoon from "@/app/_components/half-moon";
import { Button } from "@/app/_components/ui/button";
import { EMAIL_SENT_STEPS, EYEBROW_CLASS } from "@/app/_lib/constants";

function EmailSent({ email, callbackUrl, onRestart }: EmailSentProps) {
  return (
    <div className="flex flex-col items-center gap-8 text-center animate-in fade-in duration-700">
      <MoonlitLetter className="w-full max-w-64" />

      <div className="space-y-4">
        <p className={EYEBROW_CLASS}>Almost there</p>
        <h1 className="text-4xl leading-[1.05] font-extralight text-foreground sm:text-5xl">Check your inbox</h1>
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          We sent a confirmation link to <span className="break-all text-foreground">{email}</span>. Open it, and
          we will keep the lamps lit for you.
        </p>
      </div>

      <ol className="w-full space-y-4 border-y border-border py-6 text-left">
        {EMAIL_SENT_STEPS.map((step) => (
          <li key={step} className="flex items-center gap-4 text-sm text-foreground">
            <HalfMoon className="size-3.5 shrink-0 text-gold" />
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>

      <div className="flex w-full flex-col items-center gap-4">
        <Button asChild size="lg" className="w-full">
          <Link href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}>Go to sign in</Link>
        </Button>
        <button
          type="button"
          onClick={onRestart}
          className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-gold hover:underline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          Wrong address? Use a different email
        </button>
      </div>

      <p className="text-xs text-muted-foreground">No email after a few minutes? Look in your spam folder.</p>
    </div>
  );
}

export default EmailSent;
