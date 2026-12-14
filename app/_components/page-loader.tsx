import LunarCycle from "@/app/_components/lunar-cycle";
import { APP_NAME } from "@/app/_lib/constants";

function PageLoader({ message = "Preparing the house" }: PageLoaderProps) {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[50svh] place-items-center py-16">
      <div className="flex flex-col items-center gap-10">
        <LunarCycle className="size-20" />
        <div className="space-y-3 text-center">
          <p className="pl-[0.62em] text-[11px] font-normal uppercase tracking-[0.62em] text-foreground">{APP_NAME}</p>
          <p className="pl-[0.32em] text-[10px] font-semibold uppercase tracking-[0.32em] text-muted-foreground">{message}</p>
        </div>
      </div>
    </div>
  );
}

export default PageLoader;
