"use client";

import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import Button from "./Button";
import { AlertDialogDemo } from "./DeleteModal";

function Actions() {
  const invoiceContext = useInvoiceContext();

  if (!invoiceContext) return null;

  const { invoices, currentInvoiceId } = invoiceContext;
  const { setOpen } = invoiceContext;

  const invoice = invoices.find((inv) => inv.id === currentInvoiceId);

  if (!invoice) return null;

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
      {invoice.status === "paid" ? null : (
        <Button
          onClick={() => {}}
          backgroundColor="bg-[#7C5DFA] hover:bg-[#7c5dfa5e]"
          padding="py-[18px] px-[27px]"
          text="font-bold text-[15px] text-white w-[149px] text-center cursor-pointer"
        >
          Mark as Paid
        </Button>
      )}
    </div>
  );
}
export default Actions;
