// // app/(protected)/layout.tsx
// import { auth } from "@/app/_lib/auth";
// import { redirect } from "next/navigation";
// import Header from "../_components/Header";
// import FilterHeader from "../_components/FilterHeader";
// import { InvoiceProvider } from "../context/InvoiceContext";
// import ThemeProvider from "../ThemeProvider";
// import { Toaster } from "react-hot-toast";
// import { SessionProvider } from "next-auth/react";

// export default async function ProtectedLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   const session = await auth();

//   if (!session) redirect("/signin");

//   return (
//     <div className="grid lg:grid-cols-[103px_1fr] lg:h-screen bg-[#F8F8FB] dark:bg-[#0c0e16]">
//       <SessionProvider>
//         <InvoiceProvider>
//           <ThemeProvider>
//             <Header />

//             <main className="px-6 lg:px-12 overflow-y-auto">
//               <div className="md:max-w-182.5 md:mx-auto w-full">
//                 <Toaster position="top-center" />
//                 <FilterHeader />
//                 {children}
//               </div>
//             </main>
//           </ThemeProvider>
//         </InvoiceProvider>
//       </SessionProvider>
//     </div>
//   );
// }

"use client";

import { SessionProvider } from "next-auth/react";
import Header from "@/app/_components/Header";
import ThemeProvider from "@/app/ThemeProvider";
import { InvoiceProvider } from "@/app/context/InvoiceContext";
import { Toaster } from "react-hot-toast";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <InvoiceProvider>
        <ThemeProvider>
          <Header />
          <main className="px-6 lg:px-12 lg:mt-19.25 overflow-y-auto">
            <div className="md:max-w-182.5 md:mx-auto w-full">
              <Toaster position="top-center" />
              {children}
            </div>
          </main>
        </ThemeProvider>
      </InvoiceProvider>
    </SessionProvider>
  );
}
