import Form from "next/form";
import BookingField from "@/app/_components/landing/booking-field";
import { CalendarIcon, SearchIcon, UsersIcon } from "@/app/_components/icons/icons";
import { Button } from "@/app/_components/ui/button";
import { CAPACITY_CHOICES } from "@/app/_data/landing";
import { BOOKING_CONTROL_CLASS } from "@/app/_lib/constants";

function BookingBar() {
  return (
    <Form
      action="/cabins"
      aria-label="Find a cabin"
      className="grid border border-foreground/15 bg-primary-975/75 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
    >
      <BookingField label="Arrival" htmlFor="arrival" icon={CalendarIcon}>
        <input id="arrival" name="arrival" type="date" className={BOOKING_CONTROL_CLASS} />
      </BookingField>
      <BookingField label="Departure" htmlFor="departure" icon={CalendarIcon}>
        <input id="departure" name="departure" type="date" className={BOOKING_CONTROL_CLASS} />
      </BookingField>
      <BookingField label="Guests" htmlFor="capacity" icon={UsersIcon}>
        <select id="capacity" name="capacity" defaultValue="small" className={BOOKING_CONTROL_CLASS}>
          {CAPACITY_CHOICES.map(({ value, label }) => (
            <option key={value} value={value} className="bg-card">
              {label}
            </option>
          ))}
        </select>
      </BookingField>
      <Button type="submit" size="lg" className="h-auto min-h-14 sm:col-span-2 lg:col-span-1 lg:px-10">
        <SearchIcon />
        Find a cabin
      </Button>
    </Form>
  );
}

export default BookingBar;
