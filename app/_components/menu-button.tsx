import { cn } from "cn";

function MenuButton({ isOpen, className, ...props }: MenuButtonProps) {
  return (
    <button
      type="button"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      className={cn(
        "relative flex size-10 items-center justify-center text-foreground transition-colors hover:text-gold focus-visible:outline-1 focus-visible:outline-ring",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn("absolute h-[1.5px] w-7 bg-current transition-transform duration-300", isOpen ? "rotate-45" : "-translate-y-1")}
      />
      <span
        aria-hidden="true"
        className={cn("absolute h-[1.5px] w-7 bg-current transition-transform duration-300", isOpen ? "-rotate-45" : "translate-y-1")}
      />
    </button>
  );
}

export default MenuButton;
