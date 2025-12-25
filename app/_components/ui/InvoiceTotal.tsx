import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import { ItemsType, SingleInvoiceType } from "@/app/types";

function InvoiceTotal() {
  const invoiceContext = useInvoiceContext();

  if (!invoiceContext) return null;

  const { invoices, currentInvoiceId } = invoiceContext;

  if (!currentInvoiceId) return <p>No invoice selected</p>;

  const invoice: SingleInvoiceType | undefined = invoices.find(
    (inv) => inv.id === currentInvoiceId
  );

  if (!invoice) return null;

  const { items } = invoice;

  return (
    <>
      <div className="bg-[#F9FAFE] dark:bg-[#252945] text-[15px] px-6 py-6.25 rounded-lg mb-4 md:hidden">
        {items.map(({ name, quantity, price, total }: ItemsType) => (
          <div key={name} className="flex items-center justify-between pb-6">
            <p className="flex flex-col gap-2">
              <span className="text-[#0C0E16] dark:text-white font-bold">
                {name}
              </span>
              <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-bold">
                {quantity} x £ {price}
              </span>
            </p>
            <p className="text-[#0C0E16] dark:text-white font-bold">
              £ {total.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <div className="hidden md:block bg-[#F9FAFE] dark:bg-[#252945] rounded-lg p-6">
        <table className="w-full">
          <thead>
            <tr className="text-[#7E88C3] dark:text-[#DFE3FA] text-[13px]">
              <th className="text-left pb-6 font-medium">Item Name</th>
              <th className="text-right pb-6 font-medium">QTY.</th>
              <th className="text-right pb-6 font-medium">Price</th>
              <th className="text-right pb-6 font-medium">Total</th>
            </tr>
          </thead>

          <tbody className="text-[15px] font-bold text-[#0C0E16] dark:text-white">
            {items.map(({ name, quantity, price, total }: ItemsType) => (
              <tr key={name}>
                <td className="pb-6">{name}</td>
                <td className="text-right pb-6 text-[#7E88C3] dark:text-white">
                  {quantity}
                </td>
                <td className="text-right pb-6 text-[#7E88C3] dark:text-white">
                  £ {price.toLocaleString()}
                </td>
                <td className="text-right pb-6">£ {total.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between py-8 px-6 text-white bg-[#373B53] dark:bg-[#0C0E16] rounded-bl-lg rounded-br-lg">
        <p className="font-medium text-[13px]">Grand Total</p>
        <p className="font-bold text-[24px]">
          £ {invoice.total.toLocaleString()}
        </p>
      </div>
    </>
  );
}

export default InvoiceTotal;
