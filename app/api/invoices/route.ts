import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    // Generate a simple unique ID
    const newId = "XM" + Math.floor(Math.random() * 100000);

    const newInvoice = {
      id: newId,
      status: "pending",
      ...data,
    };

    // Path to your JSON file
    const filePath = path.join(process.cwd(), "app/data/data.json");

    // Read existing invoices
    const jsonData = fs.readFileSync(filePath, "utf-8");
    const invoices = JSON.parse(jsonData);

    // Add the new invoice
    invoices.push(newInvoice);

    // Save back to data.json
    fs.writeFileSync(filePath, JSON.stringify(invoices, null, 2));

    return NextResponse.json({
      message: "Invoice saved!",
      invoice: newInvoice,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Error saving invoice", error },
      { status: 500 }
    );
  }
}
