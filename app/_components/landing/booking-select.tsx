import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";

function BookingSelect({ field, id }: BookingSelectProps) {
  return (
    <Select name={field.name}>
      <SelectTrigger
        id={id}
        className="h-auto w-full border-0 bg-transparent p-0 text-[15px] text-foreground hover:bg-transparent data-placeholder:text-foreground/70"
      >
        <SelectValue placeholder={`Choose ${field.label.toLowerCase()}`} />
      </SelectTrigger>
      <SelectContent>
        {field.options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default BookingSelect;
