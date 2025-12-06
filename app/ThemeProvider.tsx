// app/ThemeProvider.tsx
"use client";

import { useEffect, ReactNode } from "react";
import { useInvoiceContext } from "./context/useInvoiceContext";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const { toggleTheme, setToggleTheme } = useInvoiceContext();

  useEffect(() => {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setToggleTheme(true);
    }
  }, [setToggleTheme]);

  useEffect(() => {
    if (toggleTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [toggleTheme]);

  return <>{children}</>;
}
