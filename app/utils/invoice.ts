import { FormValues, SingleInvoiceType } from "@/app/types";
import { addDays } from "./date";

export function createInvoiceFromForm(
  data: FormValues,
  status: "draft" | "pending"
): SingleInvoiceType {
  const createdAt = new Date();
  const paymentDue = addDays(createdAt, Number(data.paymentTerms))
    .toISOString()
    .split("T")[0];

  // map items from the form
  const items = data.items.map((item) => ({
    name: item.name,
    quantity: Number(item.quantity),
    price: Number(item.price),
    total: Number(item.quantity) * Number(item.price),
  }));

  // calculate total of all items
  const total = items.reduce((acc, item) => acc + item.total, 0);

  return {
    id: crypto.randomUUID().slice(0, 6).toUpperCase(),
    status,
    clientName: data.clientName,
    clientEmail: data.clientMail,
    description: data.description,
    paymentDue,
    createdAt: createdAt.toISOString().split("T")[0],
    paymentTerms: data.paymentTerms,
    senderAddress: {
      street: data.address,
      city: data.city,
      postCode: data.code,
      country: data.country,
    },
    clientAddress: {
      street: data.clientAddress,
      city: data.clientCity,
      postCode: data.clientCode,
      country: data.clientCountry,
    },
    items,
    total,
  };
}
