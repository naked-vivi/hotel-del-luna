import { TrashIcon } from "@/app/_components/icons/icons";

function DeleteReservation({ bookingId }: DeleteReservationProps) {
  return (
    <button
      type="button"
      aria-label={`Cancel reservation ${bookingId}`}
      className="flex grow items-center gap-2 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:bg-muted/50 hover:text-destructive"
    >
      <TrashIcon className="size-4" />
      <span className="pt-0.5">Cancel</span>
    </button>
  );
}

export default DeleteReservation;
