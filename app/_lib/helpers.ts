import { formatDistance, parseISO } from "date-fns";
import type { Cabin } from "@/app/_lib/types";

export function filterCabinsByCapacity(cabins: Cabin[], filter: string) {
  if (filter === "small") return cabins.filter((cabin) => cabin.maxCapacity <= 3);
  if (filter === "medium") return cabins.filter((cabin) => cabin.maxCapacity >= 4 && cabin.maxCapacity <= 7);
  if (filter === "large") return cabins.filter((cabin) => cabin.maxCapacity >= 8);
  return cabins;
}

export function formatDistanceFromNow(dateStr: string) {
  return formatDistance(parseISO(dateStr), new Date(), { addSuffix: true }).replace("about ", "");
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function truncateWords(text: string, limit: number) {
  const words = text.split(" ");
  return words.length > limit ? `${words.slice(0, limit).join(" ")}…` : text;
}
