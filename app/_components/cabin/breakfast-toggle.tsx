"use client";

import { Checkbox } from "@/app/_components/ui/checkbox";
import { formatCurrency } from "@/app/_lib/helpers";

function BreakfastToggle({ id, checked, price, onChange }: BreakfastToggleProps) {
  return (
    <label htmlFor={id} className="flex items-start gap-4">
      <Checkbox id={id} checked={checked} onCheckedChange={(value) => onChange(value === true)} className="mt-0.5" />
      <span className="space-y-1.5">
        <span className="block text-[15px] text-foreground">Add breakfast</span>
        <span className="block text-sm text-muted-foreground">{formatCurrency(price)} per guest, each morning</span>
      </span>
    </label>
  );
}

export default BreakfastToggle;
