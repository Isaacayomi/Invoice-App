"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

// Code-split the filter header so its bundle is not loaded on /signin,
// where it is never rendered.
const FilterHeader = dynamic(() => import("./FilterHeader"));

export default function ConditionalFilterHeader() {
  const pathname = usePathname();

  if (pathname === "/signin") return null;

  return <FilterHeader />;
}
