"use client";

import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import ActionsBar from "./ui/ActionsBar";
import Actions from "./ui/ActionsBar";
import InvoiceDescription from "./ui/InvoiceDescription";
import InvoiceTotal from "./ui/InvoiceTotal";
import { useEffect } from "react";

interface Props {
  id: string;
}

function InvoiceInfo({ id }: Props) {
  const invoiceContext = useInvoiceContext();
  const { setCurrentInvoiceId } = invoiceContext;

  useEffect(() => {
    setCurrentInvoiceId(id);
  }, [id, setCurrentInvoiceId]);
  if (!invoiceContext) return null;

  return (
    <>
      <div className="hidden md:block">
        <ActionsBar />
      </div>

      <div className="px-6 bg-white dark:bg-[#1E2139] py-[25px] rounded-lg mb-14">
        <InvoiceDescription />
        <InvoiceTotal />
      </div>

      <div className="md:hidden">
        <Actions />
      </div>
    </>
  );
}

export default InvoiceInfo;
