"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button className="resume-print-button" type="button" onClick={() => window.print()}>
      <Printer size={16} />
      PRINT / SAVE AS PDF
    </button>
  );
}
