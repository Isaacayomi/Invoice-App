"use client";

import { usePathname } from "next/navigation";
import FilterHeader from "./FilterHeader";

export default function ConditionalFilterHeader() {
  const pathname = usePathname();

  if (pathname === "/signin") return null;

  return <FilterHeader />;
}
