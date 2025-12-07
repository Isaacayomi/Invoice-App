import InvoiceInfo from "./InvoiceInfo";
import StatusHeader from "./StatusHeader";
import InvoiceCreation from "./ui/InvoiceCreation";

export type DisplayInvoiceProp = {
  id: string;
};

function DisplayInvoice({ id }: DisplayInvoiceProp) {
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
export default DisplayInvoice;
