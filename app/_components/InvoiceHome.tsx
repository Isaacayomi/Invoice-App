"use client";

import { useInvoiceContext } from "../context/useInvoiceContext";
import IllustrationEmpty from "./ui/IllustrationEmpty";
import InvoiceCreation from "./ui/InvoiceCreationForm";
import InvoiceLabel from "./ui/InvoiceLabel";

function InvoiceHome() {
  const { invoices } = useInvoiceContext();

  return (
    <>
      {invoices.length === 0 ? (
        <>
          <IllustrationEmpty />
          <InvoiceCreation />
        </>
      ) : (
        <>
          <InvoiceLabel />

          <InvoiceCreation />
        </>
      )}
    </>
  );
}
export default InvoiceHome;
