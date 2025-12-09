import { InfoProp } from "../types";
import InvoiceInfo from "./InvoiceInfo";
import StatusHeader from "./StatusHeader";
import InvoiceCreation from "./ui/InvoiceCreationForm";

function DisplayInvoice({ id }: InfoProp) {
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
