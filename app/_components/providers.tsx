"use client";

import { useState } from "react";
import { SessionProvider } from "next-auth/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Toaster from "@/app/_components/ui/toaster";
import { TooltipProvider } from "@/app/_components/ui/tooltip";
import { QUERY_STALE_TIME_MS } from "@/app/_lib/constants";

function Providers({ children }: ChildrenProps) {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: QUERY_STALE_TIME_MS, refetchOnWindowFocus: false } } })
  );

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {children}
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}

export default Providers;
