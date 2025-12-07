"use client";

import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import ActionsBar from "./ui/ActionsBar";
import Actions from "./ui/ActionsBar";
import InvoiceDescription from "./ui/InvoiceDescription";
import InvoiceTotal from "./ui/InvoiceTotal";
import { SingleInvoiceType } from "../context/InvoiceContext";
import IllustrationEmpty from "./ui/IllustrationEmpty";

type InfoProp = {
  id: string;
};

function InvoiceInfo({ id }: InfoProp) {
  const { invoices } = useInvoiceContext();

  // Find the invoice by ID
  const invoice = invoices.find((inv: SingleInvoiceType) => inv.id === id);

  if (!invoice) {
    return <IllustrationEmpty />;
  }

  return (
    <>
      <div className="hidden md:block">
        <ActionsBar invoice={invoice} />
      </div>
      <div className="px-6 bg-white dark:bg-[#1E2139] py-[25px] rounded-lg mb-14">
        <InvoiceDescription invoice={invoice} />
        <InvoiceTotal invoice={invoice} />
      </div>
      <div className="md:hidden">
        <Actions invoice={invoice} />
      </div>
    </>
  );
}

export default InvoiceInfo;
