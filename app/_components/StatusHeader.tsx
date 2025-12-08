"use client";

import { useInvoiceContext } from "../context/useInvoiceContext";
import Draft from "./ui/Draft";
import Paid from "./ui/Paid";
import Pending from "./ui/Pending";

function StatusHeader() {
  const invoiceContext = useInvoiceContext();

  if (!invoiceContext) return null;

  const { invoices, currentInvoiceId } = invoiceContext;

  const invoice = invoices.find((inv) => inv.id === currentInvoiceId);

  if (!invoice) return null;
  return (
    <>
      <div className="flex items-center justify-between m-auto bg-white dark:bg-[#1E2139] px-6 rounded-lg mb-4 md:hidden">
        <p className="text-[#888EB0] dark:text-white font-medium text-[13px] tracking-[-0.1px] py-[34px]">
          Status
        </p>
        {invoice.status === "pending" && <Pending />}
        {invoice.status === "draft" && <Draft />}
        {invoice.status === "paid" && <Paid />}
      </div>
    </>
  );
}

export default StatusHeader;
