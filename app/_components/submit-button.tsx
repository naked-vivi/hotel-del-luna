import LoadingDots from "@/app/_components/loading-dots";
import { Button } from "@/app/_components/ui/button";

function SubmitButton({ isPending, pendingLabel, disabled = false, children, className }: SubmitButtonProps) {
  return (
    <Button type="submit" size="lg" disabled={isPending || disabled} aria-busy={isPending} className={className}>
      {isPending ? <LoadingDots label={pendingLabel} /> : children}
    </Button>
  );
}

export default SubmitButton;
