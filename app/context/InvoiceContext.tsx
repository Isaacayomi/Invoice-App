"use client";

import { createContext, useState } from "react";
import data from "../data/data.json";
import { InvoiceContextType, ProviderProps, SingleInvoiceType } from "../types";

export const InvoiceContext = createContext<InvoiceContextType | null>(null);

export function InvoiceProvider({ children }: ProviderProps) {
  const [open, setOpen] = useState(false);
  const [toggleTheme, setToggleTheme] = useState(false);
  const [numItemList, setNumItemList] = useState(1);
  const [currentInvoiceId, setCurrentInvoiceId] = useState<string | null>(null);

  const [invoices, setInvoices] = useState<SingleInvoiceType[]>(data);
  const [openFilter, setOpenFilter] = useState(false);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

  function addInvoice(invoice: SingleInvoiceType) {
    setInvoices((prev) => [...prev, invoice]);
  }

  function updateInvoice(updatedInvoice: SingleInvoiceType) {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === updatedInvoice.id ? updatedInvoice : inv))
    );
  }

  return (
    <InvoiceContext.Provider
      value={{
        open,
        setOpen,
        toggleTheme,
        setToggleTheme,
        currentInvoiceId,
        setCurrentInvoiceId,
        invoices,
        setInvoices,
        addInvoice,
        updateInvoice,
        numItemList,
        setNumItemList,
        openFilter,
        setOpenFilter,
        selectedStatuses,
        setSelectedStatuses,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}
