import { LABEL_CLASS } from "@/app/_lib/constants";

function Field({ label, htmlFor, children }: FieldProps) {
  return (
    <div className="space-y-2.5">
      <label htmlFor={htmlFor} className={LABEL_CLASS}>
        {label}
      </label>
      {children}
    </div>
  );
}

export default Field;
