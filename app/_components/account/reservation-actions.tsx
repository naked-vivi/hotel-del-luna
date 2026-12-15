"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ReviewDialog from "@/app/_components/account/review-dialog";
import ConfirmDialog from "@/app/_components/confirm-dialog";
import HalfMoon from "@/app/_components/half-moon";
import { CalendarCardIcon, FountainPenIcon, ReservationCardIcon, WastebasketIcon } from "@/app/_components/icons/drawn-icons";
import { DownloadIcon, MoreIcon } from "@/app/_components/icons/icons";
import { CalendarTickIcon } from "@/app/_components/icons/nav-icons";
import { Button } from "@/app/_components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/_components/ui/dropdown-menu";
import { useCancelReservation } from "@/app/_hooks/reservations/use-cancel-reservation";
import { canChangeReservation, canReview, checkInWindow, formatStayDates, stayPhase } from "@/app/_lib/helpers";

function ReservationActions({ booking, isDetailPage = false }: ReservationActionsProps) {
  const router = useRouter();
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const cancelReservation = useCancelReservation();
  const isChangeable = canChangeReservation(booking);
  const isCheckInOpen = checkInWindow(booking).isOpen;
  const isUpcoming = stayPhase(booking) === "upcoming";

  function handleCancel() {
    cancelReservation.mutate(booking, {
      onSuccess: () => {
        if (isDetailPage) router.replace("/account/reservations");
      },
    });
  }

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label={`Options for your stay in cabin ${booking.cabins.name}`}>
            <MoreIcon className="size-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Your stay</DropdownMenuLabel>
          {!isDetailPage && (
            <DropdownMenuItem asChild>
              <Link href={`/account/reservations/${booking.id}`}>
                <CalendarCardIcon />
                View details
              </Link>
            </DropdownMenuItem>
          )}
          {isCheckInOpen && (
            <DropdownMenuItem asChild>
              <Link href={`/account/reservations/${booking.id}/check-in`}>
                <CalendarTickIcon />
                {booking.checkedInOnlineAt ? "Change arrival time" : "Check in online"}
              </Link>
            </DropdownMenuItem>
          )}
          {isUpcoming && (
            <DropdownMenuItem asChild>
              <a href={`/account/reservations/${booking.id}/calendar`} download>
                <DownloadIcon />
                Add to calendar
              </a>
            </DropdownMenuItem>
          )}
          <DropdownMenuItem asChild>
            <Link href={`/cabins/${booking.cabinId}`}>
              <ReservationCardIcon />
              View the cabin
            </Link>
          </DropdownMenuItem>
          {canReview(booking) && (
            <DropdownMenuItem onSelect={() => setIsReviewOpen(true)}>
              <HalfMoon className="size-5 text-gold" />
              Rate this stay
            </DropdownMenuItem>
          )}
          {isChangeable && (
            <>
              <DropdownMenuItem asChild>
                <Link href={`/account/reservations/edit/${booking.id}`}>
                  <FountainPenIcon />
                  Change dates or guests
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => setIsCancelOpen(true)}>
                <WastebasketIcon />
                Cancel this stay
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <ReviewDialog booking={booking} open={isReviewOpen} onOpenChange={setIsReviewOpen} />

      <ConfirmDialog
        open={isCancelOpen}
        onOpenChange={setIsCancelOpen}
        title="Cancel this stay?"
        description={`Cabin ${booking.cabins.name}, ${formatStayDates(booking.startDate, booking.endDate)}. The nights go back on sale straight away.`}
        confirmLabel="Cancel stay"
        cancelLabel="Keep it"
        pendingLabel="Cancelling"
        tone="destructive"
        onConfirm={handleCancel}
      />
    </>
  );
}

export default ReservationActions;
