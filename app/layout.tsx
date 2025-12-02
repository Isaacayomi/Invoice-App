import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header";

const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Invoice App | Manage Your Invoices Easily",
  description:
    "Create, edit, and track invoices with our user-friendly invoicing app. Supports draft, pending, and paid invoices, with dark/light mode and responsive design.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${leagueSpartan.variable} antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
