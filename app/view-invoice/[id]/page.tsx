import DisplayInvoice from "@/app/_components/DisplayInvoice";
import { InvoiceParams } from "@/app/types";

export default function Page({ params }: InvoiceParams) {
  const { id } = params;
  console.log(id);
  return <DisplayInvoice id={id} />;
}
