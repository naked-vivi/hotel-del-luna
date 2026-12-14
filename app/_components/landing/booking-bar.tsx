import Form from "next/form";
import BookingField from "@/app/_components/landing/booking-field";
import BookingSelect from "@/app/_components/landing/booking-select";
import { SearchIcon } from "@/app/_components/icons/icons";
import { Button } from "@/app/_components/ui/button";
import { HEADER_SEARCH_FIELDS } from "@/app/_data/landing";
import { SEARCH_FIELD_ICONS } from "@/app/_lib/options";

function BookingBar() {
  return (
    <Form action="/cabins" aria-label="Find a cabin" className="grid border border-foreground/15 bg-background/85 sm:grid-cols-3">
      {HEADER_SEARCH_FIELDS.map((field) => (
        <BookingField
          key={field.name}
          label={field.label}
          htmlFor={`booking-${field.name}`}
          icon={SEARCH_FIELD_ICONS[field.name]}
        >
          <BookingSelect field={field} id={`booking-${field.name}`} />
        </BookingField>
      ))}
      <Button type="submit" size="lg" className="h-auto min-h-14 sm:col-span-3">
        <SearchIcon />
        Find a cabin
      </Button>
    </Form>
  );
}

export default BookingBar;
