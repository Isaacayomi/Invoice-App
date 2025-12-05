import InvoiceInfo from "../_components/InvoiceInfo";
import StatusHeader from "../_components/StatusHeader";
import InvoiceCreation from "../_components/ui/InvoiceCreation";

export default function ViewInvoice() {
  return (
    <>
      <div className="md:hidden">
        <StatusHeader />
      </div>
      <InvoiceInfo />

      {/* Modal container */}
      {/* <InvoiceCreation /> */}
    </>
  );
}
