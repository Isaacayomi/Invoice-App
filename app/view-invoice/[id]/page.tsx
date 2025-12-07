"use client";

import InvoiceInfo from "@/app/_components/InvoiceInfo";
import StatusHeader from "@/app/_components/StatusHeader";
import InvoiceCreation from "@/app/_components/ui/InvoiceCreation";

export type InvoiceParams = {
  params: {
    id: string;
  };
};
export default function ViewInvoice({ params }: InvoiceParams) {
  const { id } = params;
  return (
    <>
      <div className="md:hidden">
        <StatusHeader />
      </div>
      <InvoiceInfo id={id} />

      {/* Modal container */}
      <InvoiceCreation />
    </>
  );
}
