import DisplayInvoice from "@/app/_components/DisplayInvoice";

export type InvoiceParams = {
  params: {
    id: string;
  };
};
export default function ViewInvoice({ params }: InvoiceParams) {
  const { id } = params;
  return <DisplayInvoice id={id} />;
}
