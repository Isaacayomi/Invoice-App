import { auth } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import InvoiceHome from "@/app/_components/InvoiceHome";

export default async function InvoicesPage() {
  const session = await auth();

  // server-side redirect if not signed in
  if (!session) {
    redirect("/signin");
  }

  return <InvoiceHome />;
}
