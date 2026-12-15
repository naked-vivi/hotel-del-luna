import Image from "next/image";
import { cn } from "cn";
import { getInitials } from "@/app/_lib/helpers";

function UserAvatar({ name, image, className }: UserAvatarProps) {
  return (
    <span
      className={cn(
        "relative flex size-9 shrink-0 items-center justify-center overflow-hidden border border-gold/40 bg-gold/10 text-[11px] font-semibold tracking-[0.12em] text-gold",
        className
      )}
    >
      {image ? (
        <Image fill src={image} alt="" sizes="40px" className="object-cover" referrerPolicy="no-referrer" />
      ) : (
        <span className="pt-0.5">{getInitials(name)}</span>
      )}
    </span>
  );
}

export default UserAvatar;
