"use client";

import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import InvoiceCard from "./InvoiceCard";
import Pending from "./Pending";
import Draft from "./Draft";
import Paid from "./Paid";

function InvoiceLabel() {
  const { invoices, selectedStatuses } = useInvoiceContext();
  const filteredInvoices =
    selectedStatuses.length === 0
      ? invoices
      : invoices.filter((invoice) => selectedStatuses.includes(invoice.status));
  return (
    <>
      {filteredInvoices.map((invoice) => (
        <InvoiceCard key={invoice.id} invoice={invoice}>
          {invoice.status === "pending" && <Pending />}
          {invoice.status === "draft" && <Draft />}
          {invoice.status === "paid" && <Paid />}
        </InvoiceCard>
      ))}
    </>
  );
}

export default InvoiceLabel;
