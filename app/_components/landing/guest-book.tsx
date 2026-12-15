import GuestNotes from "@/app/_components/landing/guest-notes";
import { getPublishedReviews } from "@/app/_lib/data-service";
import { GUEST_BOOK_LIMIT } from "@/app/_lib/constants";
import { guestNotesFrom } from "@/app/_lib/helpers";

async function GuestBook() {
  const reviews = await getPublishedReviews(undefined, GUEST_BOOK_LIMIT);
  if (!reviews.length) return null;
  return <GuestNotes notes={guestNotesFrom(reviews)} />;
}

export default GuestBook;
