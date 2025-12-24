import { auth } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import InvoiceHome from "@/app/_components/InvoiceHome";

export default async function HomePage() {
  const session = await auth();

  if (!session) {
    redirect("/signin");
  }

  return <InvoiceHome />;
}
