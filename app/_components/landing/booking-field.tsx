import { LABEL_CLASS } from "@/app/_lib/constants";

function BookingField({ label, htmlFor, icon: Icon, children }: BookingFieldProps) {
  return (
    <div className="flex flex-col gap-2 border-b border-foreground/15 px-5 py-4 sm:border-r sm:border-b-0">
      <label htmlFor={htmlFor} className={`${LABEL_CLASS} flex items-center gap-2`}>
        <Icon className="size-4" />
        <span className="pt-0.5">{label}</span>
      </label>
      {children}
    </div>
  );
}

export default BookingField;
