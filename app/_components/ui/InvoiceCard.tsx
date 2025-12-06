"use client";

import Image from "next/image";
import Link from "next/link";
import { useInvoiceContext } from "@/app/context/useInvoiceContext";

type InvoiceCardProp = {
  children: React.ReactNode;
};

function InvoiceCard({ children }: InvoiceCardProp) {
  const { invoices } = useInvoiceContext();
  // const formattedTotal = total
  //   .toFixed(2)
  //   .split(".")
  //   .map((part, index) => (index === 0 ? part.padStart(4, "0") : part))
  //   .join(".");

  return (
    <>
      {invoices.map(({ id, paymentDue, clientName, total }) => (
        <div key={total}>
          {/* Mobile invoice card */}

          <div className="mb-4 pb-[22px] px-6 bg-white dark:bg-[#1E2139] rounded-xl dark:text-[#DFE3FA] md:hidden shadow-[0_4px_10px_rgba(0,0,0,0.08)] hover:border border-[#7C5DFA]">
            <Link href="/view-invoice">
              <p className="flex items-center dark:text-[#DFE3FA] justify-between pb-6 pt-[25px]">
                <span className="text-[15px] text-[#0C0E16] dark:text-[#DFE3FA] font-bold">
                  <span className="text-[#858BB2]  text-[15px] italic tracking-[-0.25px] pr-0.5">
                    #
                  </span>
                  {id}
                </span>
                <span className="text-[#858BB2] font-medium text-[13px] tracking-[-0.1px]">
                  {clientName}
                </span>
              </p>

              <div className="flex items-center justify-between dark:text-[#DFE3FA]">
                <div className="flex gap-[9px] flex-col justify-between">
                  <p className="font-medium text-[#858BB2] dark:text-[#DFE3FA] tracking-[-0.1px] text-[13px]">
                    Due {paymentDue}
                  </p>
                  <p className="text-[#0C0E16] dark:text-[#DFE3FA] text-[15px] font-bold">
                    £{" "}
                    {total
                      .toFixed(2)
                      .split(".")
                      .map((part, index) =>
                        index === 0 ? part.padStart(4, "0") : part
                      )
                      .join(".")}
                  </p>
                </div>

                {children}
              </div>
            </Link>
          </div>

          {/* Desktop invoice card */}
          <Link
            href="/view-invoice"
            className="hidden md:flex items-center justify-evenly  mb-4 py-4 px-6 rounded-2xl bg-white dark:text-[#DFE3FA] dark:bg-[#1E2139] cursor-pointer shadow-[0_4px_10px_rgba(0,0,0,0.08)] hover:scale-102 transition-all duration-100 hover:border border-[#7C5DFA]"
          >
            <p className="text-[15px] text-[#0C0E16] dark:text-[#DFE3FA] font-bold pr-7">
              <span className="text-[#858BB2] text-[15px] italic tracking-[-0.25px] pr-0.5">
                #
              </span>
              {id}
            </p>
            <p className="font-medium text-[#858BB2] dark:text-[#DFE3FA] tracking-[-0.1px] text-[13px] pr-[51px]">
              Due {paymentDue}
            </p>
            <p className="text-[#858BB2] dark:text-[#DFE3FA] font-medium text-[13px] tracking-[-0.1px] pr-[82px]">
              {clientName}
            </p>
            <p className="text-[#0C0E16] dark:text-[#DFE3FA] text-[15px] font-bold pr-10">
              £{" "}
              {total
                .toFixed(2)
                .split(".")
                .map((part, index) =>
                  index === 0 ? part.padStart(4, "0") : part
                )
                .join(".")}
            </p>
            {children}
            <div>
              <Image
                src="/assets/icon-arrow-right.svg"
                alt="Right arrow"
                width={10}
                height={8}
              />
            </div>
          </Link>
        </div>
      ))}
    </>
  );
}
export default InvoiceCard;
