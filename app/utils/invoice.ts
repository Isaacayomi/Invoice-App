import { FormValues, SingleInvoiceType } from "@/app/types";
import { addDays } from "./date";

export function createInvoiceFromForm(
  data: FormValues,
  status: "draft" | "paid" | "pending"
): SingleInvoiceType {
  const createdAt = new Date();
  const paymentDue = addDays(createdAt, Number(data.paymentTerms))
    .toISOString()
    .split("T")[0];

  const total = Number(data.quantity) * Number(data.price);

  return {
    id: crypto.randomUUID().slice(0, 6).toUpperCase(),
    status,
    clientName: data.clientName,
    clientEmail: data.clientMail,
    description: data.description,
    paymentDue,
    createdAt: createdAt.toISOString().split("T")[0],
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
    items: [
      {
        name: data.itemName,
        quantity: Number(data.quantity),
        price: Number(data.price),
        total,
      },
    ],
    total,
  };
}
