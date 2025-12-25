"use client";

import { createContext, useState } from "react";
import data from "../data/data.json";
import { InvoiceContextType, ProviderProps, SingleInvoiceType } from "../types";

export const InvoiceContext = createContext<InvoiceContextType | null>(null);

export function InvoiceProvider({ children }: ProviderProps) {
  const [open, setOpen] = useState(false);
  const [toggleTheme, setToggleTheme] = useState(false);
  const [numItemList, setNumItemList] = useState(0);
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

  const filteredInvoices =
    selectedStatuses.length === 0
      ? invoices
      : invoices.filter((invoice) =>
          selectedStatuses.includes(invoice.status.toLowerCase())
        );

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
        filteredInvoices,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}
