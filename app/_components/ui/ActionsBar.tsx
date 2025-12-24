"use client";

import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import Actions from "./Action";
import Pending from "./Pending";
import Draft from "./Draft";
import Paid from "./Paid";

function ActionsBar() {
  const invoiceContext = useInvoiceContext();

  if (!invoiceContext) return null;

  const { invoices, currentInvoiceId } = invoiceContext;

  const invoice = invoices.find((inv) => inv.id === currentInvoiceId);

  if (!invoice) return null;

  return (
    <>
      {/* Mobile actions */}
      <div className="bg-white py-5.25 px-6 md:hidden rounded-lg dark:bg-[#252945]">
        <Actions />
      </div>

      {/* Desktop actions */}
      <div className="hidden md:flex items-center justify-between bg-white dark:bg-[#1E2139] py-5.25 px-6 rounded-lg mb-6">
        <div className="flex items-center gap-5">
          <p className="text-[13px] font-medium text-[#858BB2] dark:text-[#DFE3FA]">
            Status
          </p>
          {invoice.status === "pending" && <Pending />}
          {invoice.status === "draft" && <Draft />}
          {invoice.status === "paid" && <Paid />}
        </div>

        <div>
          <Actions />
        </div>
      </div>
    </>
  );
}

export default ActionsBar;
