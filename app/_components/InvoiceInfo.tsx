import ActionsBar from "./ui/ActionsBar";
import Actions from "./ui/ActionsBar";
import InvoiceDescription from "./ui/InvoiceDescription";
import InvoiceTotal from "./ui/InvoiceTotal";

function InvoiceInfo() {
  return (
    <>
      <div className="hidden md:block">
        <ActionsBar />
      </div>
      <div className="px-6 bg-white dark:bg-[#1E2139] py-[25px] rounded-lg mb-14">
        <InvoiceDescription />
        <InvoiceTotal />
      </div>
      <div className="md:hidden">
        <Actions />
      </div>
    </>
  );
}

export default InvoiceInfo;
