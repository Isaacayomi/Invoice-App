"use client";

import { useInvoiceContext } from "../context/useInvoiceContext";
import IllustrationEmpty from "./ui/IllustrationEmpty";
import InvoiceCreation from "./ui/InvoiceCreationForm";
import InvoiceLabel from "./ui/InvoiceLabel";

function InvoiceHome() {
  const { filteredInvoices } = useInvoiceContext();

  return (
    <>
      {filteredInvoices.length === 0 ? (
        <div className="h-screen">
          <IllustrationEmpty />
          <InvoiceCreation />
        </div>
      ) : (
        <div className="h-screen">
          <InvoiceLabel />

          <InvoiceCreation />
        </div>
      )}
    </>
  );
}
export default InvoiceHome;
