import InvoiceInfo from "../_components/InvoiceInfo";
import StatusHeader from "../_components/StatusHeader";
import InvoiceCreation from "../_components/ui/InvoiceCreation";
import InvoiceDescription from "../_components/ui/InvoiceDescription";

export default function ViewInvoice() {
  return (
    <>
      <div className="md:hidden">{/* <StatusHeader /> */}</div>
      <InvoiceInfo />

      {/* Modal container */}
      <div className="fixed inset-0 z-50 flex justify-center md:justify-start items-start pt-[72px] md:pt-[72px] lg:pt-0 lg:left-25">
        <div className="bg-white w-full md:max-w-[616px] h-full overflow-y-auto rounded-tr-xl rounded-br-xl shadow-2xl px-6 py-6 relative">
          <InvoiceCreation />
        </div>
      </div>
    </>
  );
}
