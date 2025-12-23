import DisplayInvoice from "@/app/_components/DisplayInvoice";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DisplayInvoice id={id} />;
}
