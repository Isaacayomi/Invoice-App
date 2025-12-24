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
        <div className="">
          <IllustrationEmpty />
          <InvoiceCreation />
        </div>
      ) : (
        <div className="">
          <InvoiceLabel />

          <InvoiceCreation />
        </div>
      )}
    </>
  );
}
export default InvoiceHome;
