import { cn } from "cn";

function FormMessage({ tone = "error", children }: FormMessageProps) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "border px-4 py-3 text-sm leading-relaxed",
        tone === "error"
          ? "border-destructive/40 bg-destructive/5 text-destructive"
          : "border-status-success/30 bg-status-success-bg text-status-success"
      )}
    >
      {children}
    </p>
  );
}

export default FormMessage;
