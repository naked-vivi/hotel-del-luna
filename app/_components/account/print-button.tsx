"use client";

import { PrinterIcon } from "@/app/_components/icons/icons";
import { Button } from "@/app/_components/ui/button";

function PrintButton() {
  function handlePrint() {
    const root = document.documentElement;
    const wasDark = root.classList.contains("dark");
    root.classList.remove("dark");
    window.print();
    if (wasDark) root.classList.add("dark");
  }

  return (
    <Button type="button" variant="outline" className="w-full print:hidden" onClick={handlePrint}>
      <PrinterIcon />
      Print receipt
    </Button>
  );
}

export default PrintButton;
