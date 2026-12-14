import Image from "next/image";
import Link from "next/link";
import { format, isToday } from "date-fns";
import CabinNumber from "@/app/_components/cabin-number";
import DeleteReservation from "@/app/_components/delete-reservation";
import StayTag from "@/app/_components/stay-tag";
import { EditIcon } from "@/app/_components/icons/icons";
import { formatDistanceFromNow } from "@/app/_lib/helpers";

function ReservationCard({ booking }: ReservationCardProps) {
  const {
    id,
    startDate,
    endDate,
    numNights,
    totalPrice,
    numGuests,
    created_at,
    cabins: { name, image },
  } = booking;

  return (
    <li className="flex flex-col border border-border bg-card sm:flex-row">
      <div className="relative aspect-video border-b border-border sm:aspect-square sm:w-36 sm:border-r sm:border-b-0">
        <Image fill src={image} alt={`Cabin ${name}`} sizes="(min-width: 640px) 144px, 100vw" className="object-cover" />
      </div>

      <div className="flex grow flex-col gap-3 px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-light text-foreground">
            {numNights} nights in <CabinNumber name={name} />
          </h3>
          <StayTag startDate={startDate} />
        </div>

        <p className="text-sm text-muted-foreground">
          {format(new Date(startDate), "EEE, MMM dd yyyy")} (
          {isToday(new Date(startDate)) ? "Today" : formatDistanceFromNow(startDate)}) &mdash;{" "}
          {format(new Date(endDate), "EEE, MMM dd yyyy")}
        </p>

        <div className="mt-auto flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <p className="text-xl font-extralight text-foreground tabular-nums">${totalPrice}</p>
          <p className="text-sm text-muted-foreground">
            {numGuests} guest{numGuests > 1 && "s"}
          </p>
          <p className="ml-auto text-xs text-muted-foreground">
            Booked {format(new Date(created_at), "EEE, MMM dd yyyy, p")}
          </p>
        </div>
      </div>

      <div className="flex border-t border-border sm:w-32 sm:flex-col sm:border-t-0 sm:border-l">
        <Link
          href={`/account/reservations/edit/${id}`}
          className="flex grow items-center gap-2 border-r border-border px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground sm:border-r-0 sm:border-b"
        >
          <EditIcon className="size-4" />
          <span className="pt-0.5">Edit</span>
        </Link>
        <DeleteReservation bookingId={id} />
      </div>
    </li>
  );
}

export default ReservationCard;
