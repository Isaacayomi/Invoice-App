import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import { SingleInvoiceType } from "@/app/types";

function InvoiceDescription() {
  const invoiceContext = useInvoiceContext();

  if (!invoiceContext) return null;

  const { invoices, currentInvoiceId } = invoiceContext;

  if (!currentInvoiceId) return null;

  const invoice: SingleInvoiceType | undefined = invoices.find(
    (inv) => inv.id === currentInvoiceId
  );

  if (!invoice) return null;

  return (
    <>
      <div className="md:flex md:justify-between md:items-center md:px-8">
        <p className="flex flex-col pb-7.5 ">
          <span className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
            <span className="text-[#7E88C3] ">#</span>
            {invoice.id}
          </span>
          <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px]">
            {invoice.description}
          </span>
        </p>

        <p className="flex flex-col pb-7.75 text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] font-medium md:text-right md:leading-[-0.1px] ">
          <span>{invoice.senderAddress.street}</span>
          <span>{invoice.senderAddress.city}</span>
          <span>{invoice.senderAddress.postCode}</span>
          <span>{invoice.senderAddress.country}</span>
        </p>
      </div>

      <div className="md:flex md:gap-29.5 md:items-start md:pt-5.25 md:px-8">
        <div className="flex items-center gap-15.5 pb-8.75 md:pb-11.75 md:gap-29.5 ">
          <div className="flex flex-col gap-7.75">
            <div>
              <p className="flex justify-center flex-col gap-3.25">
                <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px]">
                  Invoice Date
                </span>
                <span className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
                  {invoice.createdAt}
                </span>
              </p>
            </div>

            <div>
              <p className="flex flex-col gap-3.25">
                <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px]">
                  Payment Due
                </span>
                <span className="text-[#0C0E16] dark:text-white font-bold text-[15px]">
                  {invoice.paymentDue}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-7.75">
            <div>
              <p className="flex justify-center flex-col gap-3.25">
                <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px]">
                  Bill To
                </span>
                <span className="font-bold text-[15px] dark:text-white text-[#0C0E16] md:pb-1.75">
                  {invoice.clientName}
                </span>
              </p>
              <p className="flex flex-col text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px] leading-[-0.1px]">
                <span>{invoice.clientAddress.street}</span>
                <span>{invoice.clientAddress.city}</span>
                <span>{invoice.clientAddress.postCode}</span>
                <span>{invoice.clientAddress.country}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pb-9.5 flex flex-col md:pb-0">
          <p className="font-medium text-[#7E88C3] dark:text-[#DFE3FA] text-[13px]">
            Sent to
          </p>
          <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
            <a href={`mailto:${invoice.clientEmail}`}>{invoice.clientEmail}</a>
          </p>
        </div>
      </div>
    </>
  );
}

export default InvoiceDescription;
