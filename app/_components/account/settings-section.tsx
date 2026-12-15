import { cn } from "cn";
import { EYEBROW_CLASS } from "@/app/_lib/constants";

function SettingsSection({ title, description, tone = "default", children }: SettingsSectionProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        "grid max-w-3xl gap-7 border bg-card p-6 sm:p-8 md:grid-cols-[14rem_1fr]",
        tone === "destructive" ? "border-destructive/40" : "border-border"
      )}
    >
      <div className="space-y-3">
        <p className={cn(EYEBROW_CLASS, tone === "destructive" && "text-destructive")}>{title}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default SettingsSection;
