"use client";

import { useInvoiceContext } from "../context/useInvoiceContext";

function FilterCard() {
  const status = ["Draft", "Pending", "Paid"];
  const { openFilter } = useInvoiceContext();
  return (
    <>
      {openFilter && (
        <div className="absolute mt-[170px] -left-3 dark:bg-[#252945] bg-[#DFE3FA] rounded-md  max-w-48 w-full p-6">
          {status.map((stat, i) => {
            return (
              <div key={i} className="flex items-center gap-[13px]">
                <input type="checkbox" />
                <p className="font-bold text-[15px] ">{stat}</p>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

export default FilterCard;
