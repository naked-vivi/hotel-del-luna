import HalfMoon from "@/app/_components/half-moon";
import { EYEBROW_CLASS } from "@/app/_lib/constants";

function MenuEyebrow({ children }: ChildrenProps) {
  return (
    <p className="flex items-center gap-3">
      <HalfMoon className="size-3 shrink-0 text-gold" />
      <span className={`${EYEBROW_CLASS} pt-0.5`}>{children}</span>
    </p>
  );
}

export default MenuEyebrow;
