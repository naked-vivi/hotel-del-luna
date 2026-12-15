"use client";

import { Toaster as Sonner } from "sonner";
import { CloseIcon } from "@/app/_components/icons/icons";
import { HalfMoonGlyph, NewMoonGlyph, QuarterMoonGlyph, WaxingGlyph } from "@/app/_components/icons/toast-icons";
import { TOAST_CLASS_NAMES, TOAST_DURATION_MS } from "@/app/_lib/constants";

function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      gap={12}
      duration={TOAST_DURATION_MS}
      closeButton
      icons={{
        success: <HalfMoonGlyph />,
        error: <NewMoonGlyph />,
        info: <QuarterMoonGlyph />,
        loading: <WaxingGlyph />,
        close: <CloseIcon />,
      }}
      toastOptions={{ unstyled: true, classNames: TOAST_CLASS_NAMES }}
    />
  );
}

export default Toaster;
