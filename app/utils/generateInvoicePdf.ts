import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { SingleInvoiceType } from "@/app/types";

export function handleDownloadPdf(invoice: SingleInvoiceType) {
  const doc = new jsPDF();
  let y = 20;

  doc.setFontSize(18);
  doc.text("Invoice", 20, y);
  y += 10;

  doc.setFontSize(12);
  doc.text(`#${invoice.id}`, 20, y);
  y += 6;
  doc.text(invoice.description, 20, y);
  y += 10;

  doc.text(`Invoice Date: ${invoice.createdAt}`, 20, y);
  y += 6;
  doc.text(`Payment Due: ${invoice.paymentDue}`, 20, y);
  y += 10;

  const tableColumn = ["Item", "Qty", "Price", "Total"];
  const tableRows = invoice.items.map((item) => [
    item.name,
    item.quantity.toString(),
    `£ ${item.price}`,
    `£ ${item.price * item.quantity}`,
  ]);

  autoTable(doc, {
    startY: y,
    head: [tableColumn],
    body: tableRows,
    styles: { fontSize: 12 },
    headStyles: { fillColor: [124, 93, 250] },
  });

  const lastAutoTable = (doc as jsPDF & { lastAutoTable?: { finalY: number } })
    .lastAutoTable;
  const finalY = (lastAutoTable?.finalY ?? y) + 10;

  const grandTotal = invoice.items.reduce(
    (acc, i) => acc + i.price * i.quantity,
    0
  );

  doc.setFont("bold");
  doc.text(`Grand Total: £ ${grandTotal}`, 160, finalY, {
    align: "right",
  });

  doc.save(`invoice-${invoice.id}.pdf`);
}
