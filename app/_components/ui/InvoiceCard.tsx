type InvoiceCardProp = {
  children: React.ReactNode;
};

function InvoiceCard({ children }: InvoiceCardProp) {
  return (
    <div className="mb-4 pb-[22px] px-6 bg-white rounded-xl">
      <p className="flex items-center justify-between pb-6 pt-[25px]">
        <span className="text-[15px] text-[#0C0E16] font-bold">
          <span className="text-[#858BB2] text-[15px] italic tracking-[-0.25px] pr-0.5">
            #
          </span>
          RT3080
        </span>
        <span className="text-[#858BB2] font-medium text-[13px] tracking-[-0.1px]">
          Jensen Huang
        </span>
      </p>

      <div className="flex items-center justify-between">
        <div className="flex gap-[9px] flex-col justify-between">
          <p className="font-medium text-[#858BB2] tracking-[-0.1px] text-[13px]">
            Due 19 Aug 2021
          </p>
          <p className="text-[#0C0E16] text-[15px] font-bold">£ 1,800.90</p>
        </div>

        {children}
      </div>
    </div>
  );
}
export default InvoiceCard;
