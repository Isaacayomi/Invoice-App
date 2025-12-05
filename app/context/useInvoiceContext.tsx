"use client";

import { useContext } from "react";
import { InvoiceContext } from "./InvoiceContext";

function useInvoiceContext() {
  const context = useContext(InvoiceContext);

  if (context === null) {
    throw new Error("useInvoice must be used within a InvoiceProvider");
  }

  return context;
}

export { useInvoiceContext };
