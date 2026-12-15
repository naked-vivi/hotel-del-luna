"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { pluralize } from "@/app/_lib/helpers";

function GuestCountSelect({ id, max, value, onChange, triggerClassName }: GuestCountSelectProps) {
  const counts = Array.from({ length: max }, (_, index) => index + 1);

  return (
    <Select value={String(value)} onValueChange={(next) => onChange(Number(next))}>
      <SelectTrigger id={id} className={triggerClassName ?? "w-full"}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {counts.map((count) => (
          <SelectItem key={count} value={String(count)}>
            {pluralize(count, "guest")}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default GuestCountSelect;
