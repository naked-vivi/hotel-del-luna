import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";

function HeaderSearchSelect({ field }: HeaderSearchSelectProps) {
  return (
    <Select name={field.name}>
      <SelectTrigger
        aria-label={field.label}
        className="h-10 min-w-36 border-0 border-r border-foreground/15 bg-transparent pt-0.5 text-[10px] font-semibold tracking-[0.2em] text-foreground uppercase hover:bg-foreground/5 data-placeholder:text-foreground/80"
      >
        <SelectValue placeholder={field.label} />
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

export default HeaderSearchSelect;
