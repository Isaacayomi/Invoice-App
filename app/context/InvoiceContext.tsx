"use client";

import { createContext, useState } from "react";

type ProviderProps = {
  children: React.ReactNode;
};

type InvoiceContextType = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleTheme: boolean;
  setToggleTheme: React.Dispatch<React.SetStateAction<boolean>>;
};

export const InvoiceContext = createContext<InvoiceContextType | null>(null);

export function InvoiceProvider({ children }: ProviderProps) {
  const [open, setOpen] = useState(false);
  const [toggleTheme, setToggleTheme] = useState(false);

  return (
    <InvoiceContext.Provider
      value={{ open, setOpen, toggleTheme, setToggleTheme }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}
