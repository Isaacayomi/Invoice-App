"use client";

import Image from "next/image";
import { FiChevronDown } from "react-icons/fi";
import Button from "./ui/Button";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useInvoiceContext } from "../context/useInvoiceContext";
import NotFound from "../_not-found/page";
import FilterCard from "./FilterCard";

function FilterHeader() {
  const {
    invoices,
    setOpen,
    toggleTheme,
    setCurrentInvoiceId,
    openFilter,
    setOpenFilter,
    filteredInvoices,
  } = useInvoiceContext();
  const pathName = usePathname();
  const router = useRouter();

  const pathParts = pathName.split("/");
  const invoiceId = pathParts[2];
  const isViewingInvoice = pathParts[1] === "view-invoice";

  const invoice = invoices.find((inv) => inv.id === invoiceId);

  if (isViewingInvoice && !invoice) {
    return <NotFound />;
  }

  return (
    <div className={`${toggleTheme ? "dark" : ""}`}>
      {!isViewingInvoice ? (
        <div className="flex items-center justify-between mb-8">
          <p className="flex justify-center flex-col gap-0.75">
            <span className="text-[24px] font-bold text-[#0C0E16] dark:text-white md:text-[36px]">
              Invoices
            </span>

            <span className="text-[13px] font-medium text-[#888EB0] dark:text-[#DFE3FA] md:hidden">
              {filteredInvoices.length === 0
                ? "No Invoice"
                : `${filteredInvoices.length} Invoices`}
            </span>

            <span className="text-[13px] font-medium text-[#888EB0] dark:text-[#DFE3FA] hidden md:block">
              There are{" "}
              {filteredInvoices.length === 0
                ? "no invoices"
                : `${filteredInvoices.length} Invoices`}
            </span>
          </p>

          <div className="flex items-center gap-[18.94px] relative">
            <div
              onClick={() => setOpenFilter(!openFilter)}
              className="flex items-center gap-3 md:cursor-pointer"
            >
              <p className="text-[15px] font-bold text-[#0C0E16] dark:text-white md:hidden">
                Filter
              </p>
              <p className="text-[15px] font-bold text-[#0C0E16] dark:text-white hidden md:block ">
                Filter by status
              </p>
              <FiChevronDown
                className={` ${
                  openFilter && "rotate-180"
                } text-[#7C5DFA] text-2xl`}
              />
            </div>

            <FilterCard />

            <div
              onClick={() => {
                setCurrentInvoiceId(null);
                setOpen(true);
              }}
            >
              <Button backgroundColor="bg-[#7C5DFA] hover:bg-[#9277FF]">
                <div className="rounded-full p-[11.02px] bg-white cursor-pointer">
                  <Image
                    src="/assets/icon-plus.svg"
                    alt="new icon"
                    height={10}
                    width={10}
                  />
                </div>
                <p className="font-bold text-[15px] text-white block md:hidden">
                  New
                </p>
                <p className="font-bold text-[15px] text-white hidden md:block">
                  New Invoice
                </p>
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="flex items-center gap-[23.66px] mb-7.75 md:cursor-pointer"
          onClick={() => router.back()}
        >
          <Image
            src="/assets/icon-arrow-left.svg"
            alt="Arrow back"
            width={8.46}
            height={4.23}
          />
          <span className="font-bold text-[15px] tracking-[-0.25px]">
            Go Back
          </span>
        </div>
      )}
    </div>
  );
}

export default FilterHeader;
