import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header";
import FilterHeader from "./_components/FilterHeader";
import { InvoiceProvider } from "./context/InvoiceContext";
import ThemeProvider from "./ThemeProvider";
import { Toaster } from "react-hot-toast";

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
        <div className="grid lg:grid-cols-[103px_1fr] lg:h-screen z-99 bg-[#F8F8FB] dark:bg-[#0c0e16]">
          {/* <Toaster /> */}
          <InvoiceProvider>
            <ThemeProvider>
              <Header />

              <main className="px-6 lg:px-12 lg:mt-[77px]  overflow-y-auto">
                <div className="md:max-w-[730px] md:mx-auto w-full">
                  <Toaster position="top-center" />
                  <FilterHeader />

                  {children}
                </div>
              </main>
            </ThemeProvider>
          </InvoiceProvider>
        </div>
      </body>
    </html>
  );
}
