"use client";

import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import Button from "./Button";
import { AlertDialogDemo } from "./DeleteModal";
import toast from "react-hot-toast";
import { FaDownload } from "react-icons/fa";
import { handleDownloadPdf } from "@/app/utils/generateInvoicePdf";
import { InvoiceStatus } from "@/app/types";

function Actions() {
  const invoiceContext = useInvoiceContext();

  if (!invoiceContext) return null;

  const { invoices, currentInvoiceId, setInvoices } = invoiceContext;
  const { setOpen } = invoiceContext;

  const invoice = invoices.find((inv) => inv.id === currentInvoiceId);

  if (!invoice) return null;

  function handleMarkAsPaid() {
    if (!invoice) return;

    const updatedInvoices = invoices.map((inv) =>
      inv.id === currentInvoiceId
        ? { ...inv, status: "paid" as InvoiceStatus }
        : inv
    );

    setInvoices(updatedInvoices);
    toast.success("Invoice Marked as Paid");
  }

  return (
    <div className="flex items-center justify-center gap-2">
      {invoice.status === "paid" ? null : (
        <Button
          onClick={() => setOpen((open) => !open)}
          backgroundColor="bg-[#F9FAFE] hover:bg-[#F9FAFE]/50"
          padding="py-[18px] px-[27px]"
          text="font-bold text-[15px] text-[#7E88C3] w-[89px] text-center cursor-pointer"
        >
          Edit
        </Button>
      )}

      <AlertDialogDemo />
      {invoice.status === "paid" || invoice.status === "draft" ? null : (
        <Button
          onClick={handleMarkAsPaid}
          backgroundColor="bg-[#7C5DFA] hover:bg-[#7c5dfa5e]"
          padding="py-[18px] px-[27px]"
          text="font-bold text-[15px] text-white w-[149px] text-center cursor-pointer"
        >
          Mark as Paid
        </Button>
      )}

      {invoice.status === "paid" && (
        <Button
          onClick={() => handleDownloadPdf(invoice)}
          // onClick={handleDownload}
          backgroundColor="dark:bg-[#F9FAFE] bg-[#1E2139] hover:bg-[#F9FAFE]/50 dark:hover:bg-[#252945]"
          padding="py-[18px] px-[27px]"
          text="font-bold text-[15px] dark:text-[#7E88C3] text-white w-[149px] text-center cursor-pointer flex items-center justify-center gap-2"
        >
          <FaDownload />
          Download
        </Button>
      )}
    </div>
  );
}
export default Actions;
