import DisplayInvoice from "@/app/_components/DisplayInvoice";
// import { InvoiceParams } from "@/app/types";

type PageProps = {
  params: {
    id: string;
  };
};

export default function Page({ params }: PageProps) {
  const { id } = params;
  console.log(id);
  return <DisplayInvoice id={id} />;
}
