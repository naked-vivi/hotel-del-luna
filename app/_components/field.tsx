import RequiredMark from "@/app/_components/required-mark";
import { LABEL_CLASS } from "@/app/_lib/constants";

function Field({ label, htmlFor, required = false, aside, children }: FieldProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={htmlFor} className={LABEL_CLASS}>
          {label}
          {required && <RequiredMark />}
        </label>
        {aside}
      </div>
      {children}
    </div>
  );
}

export default Field;
