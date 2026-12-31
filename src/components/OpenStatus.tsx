"use client";

import { useClinicStatus } from "@/lib/hooks";

/** Live open or closed line. Shows the plain hours until the page is ready. */
export default function OpenStatus() {
  const status = useClinicStatus();
  if (!status) return <span>Monday to Friday 9 to 6, Saturday 9 to 2</span>;
  return <span className={`font-semibold ${status.open ? "text-emerald-800" : ""}`}>{status.label}</span>;
}
