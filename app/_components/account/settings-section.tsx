import { cn } from "cn";
import { EYEBROW_CLASS } from "@/app/_lib/constants";

function SettingsSection({ title, description, tone = "default", children }: SettingsSectionProps) {
  const isDestructive = tone === "destructive";

  return (
    <section
      aria-label={title}
      className={cn(
        "flex max-w-3xl flex-col gap-7 border bg-card p-6 sm:p-8",
        isDestructive ? "border-destructive/40" : "border-border"
      )}
    >
      <div className="space-y-3">
        <p className={cn(EYEBROW_CLASS, isDestructive && "text-destructive")}>{title}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className={cn("min-w-0 border-t pt-7", isDestructive ? "border-destructive/25" : "border-border")}>{children}</div>
    </section>
  );
}

export default SettingsSection;
