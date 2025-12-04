import InvoiceInfo from "../_components/InvoiceInfo";
import StatusHeader from "../_components/StatusHeader";

export default function ViewInvoice() {
  return (
    <>
      <div className="md:hidden">
        <StatusHeader />
      </div>
      <InvoiceInfo />
    </>
  );
}
