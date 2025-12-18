"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Button from "./Button";
import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export function AlertDialogDemo() {
  const router = useRouter();
  const invoiceContext = useInvoiceContext();

  if (!invoiceContext) return;

  const { invoices, currentInvoiceId, setInvoices } = invoiceContext;

  const invoice = invoices.find((inv) => inv.id === currentInvoiceId);
  function handleDelete() {
    if (!invoice) return;

    const updatedInvoices = invoices.filter(
      (inv) => inv.id !== currentInvoiceId
    );
    setInvoices(updatedInvoices);
    toast.success("Invoice Deleted");
    router.back();
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          backgroundColor="bg-[#EC5757] hover:bg-[#EC5757]/50"
          padding="py-[18px] px-[27px]"
          text="font-bold text-[15px] text-white w-[89px] text-center cursor-pointer"
        >
          Delete
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent
        className=" max-w-[400px] w-full mx-auto md:w-[480px]
          px-12 pt-[51px] pb-12
          max-md:px-6 max-md:pt-6 max-md:pb-6 dark:bg-[#141625] dark:border-none
        "
      >
        <AlertDialogHeader className="max-md:text-center">
          <AlertDialogTitle
            className="sm:text-left
              md:text-[24px] text-[#0C0E16] dark:text-white pb-3 font-bold
              max-md:text-[20px]
            "
          >
            Confirm Deletion
          </AlertDialogTitle>

          <AlertDialogDescription className="sm:w-[263px] text-[#888EB0] dark:text-white max-md:text-[14px] md:w-[384px]">
            Are you sure you want to delete invoice #XM9141? This action cannot
            be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter
          className="
            max-md:flex max-md:flex-col max-md:gap-3 max-md:pt-6
          "
        >
          <AlertDialogCancel
            className="
              bg-[#F9FAFE] hover:bg-[#F9FAFE]/50 text-[#7E88C3] dark:text-white
              rounded-full font-bold text-[15px] h-12
              max-md:w-full sm:w-[91px] cursor-pointer
            "
          >
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={handleDelete}
            className="
              bg-[#EC5757] dark:text-white hover:bg-[#EC5757]/50 
              text-[15px] w-[89px] rounded-full py-[18px] px-6 font-bold h-12
              max-md:w-full sm:w-[81px] cursor-pointer
            "
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
