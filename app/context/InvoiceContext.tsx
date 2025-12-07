"use client";

import { createContext, useState } from "react";
import data from "../data/data.json";
import { InvoiceContextType, ProviderProps } from "../types";

export const InvoiceContext = createContext<InvoiceContextType | null>(null);

export function InvoiceProvider({ children }: ProviderProps) {
  const [open, setOpen] = useState(false);
  const [toggleTheme, setToggleTheme] = useState(false);

  return (
    <InvoiceContext.Provider
      value={{
        open,
        setOpen,
        toggleTheme,
        setToggleTheme,
        invoices: data,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}
