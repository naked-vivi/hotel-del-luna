import { EYEBROW_CLASS } from "@/app/_lib/constants";

function AuthHeader({ eyebrow, title, description }: AuthHeaderProps) {
  return (
    <header className="space-y-4">
      <p className={EYEBROW_CLASS}>{eyebrow}</p>
      <h1 className="text-4xl leading-[1.05] font-extralight text-foreground sm:text-5xl">{title}</h1>
      <p className="text-[15px] leading-relaxed text-muted-foreground">{description}</p>
    </header>
  );
}

export default AuthHeader;
