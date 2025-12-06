"use client";

import { createContext, useState } from "react";
import data from "../data/data.json";

type SingleInvoiceType = {
  clientName: string;
  status: string;
  id: string;
  description: string;
  total: number;
  paymentDue: string;
};

type InvoiceContextType = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleTheme: boolean;
  setToggleTheme: React.Dispatch<React.SetStateAction<boolean>>;
  invoices: SingleInvoiceType[];
};

type ProviderProps = {
  children: React.ReactNode;
};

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
