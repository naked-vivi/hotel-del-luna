"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { cn } from "cn";
import { HeartIcon } from "@/app/_components/icons/icons";
import { useSavedCabins } from "@/app/_hooks/saved/use-saved-cabins";
import { useToggleSavedCabin } from "@/app/_hooks/saved/use-toggle-saved-cabin";
import { SAVE_BUTTON_CLASSES } from "@/app/_lib/constants";

function SaveCabinButton({ cabinId, cabinName, variant = "overlay" }: SaveCabinButtonProps) {
  const { status } = useSession();
  const pathname = usePathname();
  const { data: savedIds = [] } = useSavedCabins();
  const toggleSaved = useToggleSavedCabin();
  const isSaved = savedIds.includes(cabinId);
  const text = variant === "outline" && <span className="pt-0.5">{isSaved ? "Saved" : "Save"}</span>;

  if (status === "unauthenticated") {
    return (
      <Link
        href={`/login?callbackUrl=${encodeURIComponent(pathname)}`}
        aria-label={`Sign in to save cabin ${cabinName}`}
        title="Sign in to save"
        className={SAVE_BUTTON_CLASSES[variant]}
      >
        <HeartIcon className="size-4 transition-colors group-hover:text-destructive" />
        {text}
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={isSaved ? `Remove cabin ${cabinName} from saved` : `Save cabin ${cabinName}`}
      title={isSaved ? "Saved" : "Save for later"}
      disabled={status === "loading"}
      onClick={() => toggleSaved.mutate({ cabinId, cabinName, save: !isSaved })}
      className={cn(SAVE_BUTTON_CLASSES[variant], isSaved && variant === "outline" && "border-destructive text-destructive")}
    >
      <HeartIcon className={cn("size-4 transition-colors group-hover:text-destructive", isSaved && "fill-current text-destructive")} />
      {text}
    </button>
  );
}

export default SaveCabinButton;
