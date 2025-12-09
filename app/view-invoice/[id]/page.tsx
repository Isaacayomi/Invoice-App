import DisplayInvoice from "@/app/_components/DisplayInvoice";
import { InvoiceParams } from "@/app/types";

export default async function ViewInvoice({ params }: InvoiceParams) {
  const { id } = await params;
  console.log(id);
  return <DisplayInvoice id={id} />;
}
