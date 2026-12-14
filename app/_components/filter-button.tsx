import { cn } from "cn";

function FilterButton({ filter, activeFilter, onClick, children }: FilterButtonProps) {
  const isActive = filter === activeFilter;

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => onClick(filter)}
      className={cn(
        "h-10 flex-none border-l border-input px-4 pt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] whitespace-nowrap transition-colors first:border-l-0 focus-visible:outline-1 focus-visible:outline-ring",
        isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}

export default FilterButton;
