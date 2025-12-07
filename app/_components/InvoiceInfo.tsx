"use client";

import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import ActionsBar from "./ui/ActionsBar";
import Actions from "./ui/ActionsBar";
import InvoiceDescription from "./ui/InvoiceDescription";
import InvoiceTotal from "./ui/InvoiceTotal";
import { SingleInvoiceType } from "../types";
import { InfoProp } from "../types";

function InvoiceInfo({ id }: InfoProp) {
  const { invoices } = useInvoiceContext();

  // Find the invoice by ID
  const invoice = invoices.find((inv: SingleInvoiceType) => inv.id);
  console.log(invoice);

  return (
    <>
      <>
        <div className="hidden md:block">
          <ActionsBar />
        </div>
        <div className="px-6 bg-white dark:bg-[#1E2139] py-[25px] rounded-lg mb-14">
          <InvoiceDescription invoice={invoice} />
          <InvoiceTotal />
        </div>
        <div className="md:hidden">
          <Actions />
        </div>
      </>
    </>
  );
}

export default InvoiceInfo;
