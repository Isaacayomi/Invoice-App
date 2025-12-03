import Image from "next/image";
import { FiChevronDown } from "react-icons/fi";
import Button from "./ui/Button";
import Link from "next/link";

function FilterHeader() {
  return (
    <div className="flex items-center justify-between mb-8">
      <p className="flex justify-center flex-col gap-[3px]">
        <span className="text-[24px] font-bold text-[#0C0E16] md:text-[36px]">
          Invoices
        </span>
        <span className="text-[13px] font-medium text-[#888EB0] md:hidden">
          7 invoices
        </span>

        <span className="text-[13px] font-medium text-[#888EB0] hidden md:block">
          There are 7 total invoices
        </span>
      </p>

      <div className="flex items-center gap-[18.94px]">
        <div className="flex items-center gap-3 md:cursor-pointer">
          <p className="text-[#0C0E16] text-[15px] font-bold md:hidden">
            Filter
          </p>
          <p className="text-[#0C0E16] text-[15px] font-bold hidden md:block">
            Filter by status
          </p>
          <FiChevronDown className="text-[#7C5DFA] text-2xl " />
        </div>

        <Button>
          <Link href="/create-invoice">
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
          </Link>
        </Button>
      </div>
    </div>
  );
}
export default FilterHeader;
