"use client";

import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import InvoiceCard from "./InvoiceCard";
import Pending from "./Pending";
import Draft from "./Draft";
import Paid from "./Paid";
import IllustrationEmpty from "./IllustrationEmpty";

function InvoiceLabel() {
  const { invoices } = useInvoiceContext();

  return (
    <>
      {/* {!invoices && <IllustrationEmpty />} */}

      {/* {invoices.map(({ id, status }) => {
        <InvoiceCard key={id}>
          {status === "pending" && <Pending />}
          {status === "paid" && <Paid />}
          {status === "draft" && <Draft />}
        </InvoiceCard>;
      })} */}
      <InvoiceCard>
        {" "}
        <Pending />
      </InvoiceCard>
    </>
  );
}

export default InvoiceLabel;
