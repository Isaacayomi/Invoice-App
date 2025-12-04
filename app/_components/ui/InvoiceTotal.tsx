function InvoiceTotal() {
  return (
    <>
      <div className="bg-[#F9FAFE] text-[15px] px-[24px] py-[25px] rounded-lg ">
        <div className="flex items-center justify-between pb-[24px]">
          <p className="flex flex-col gap-[8px]">
            <span className="text-[#0C0E16] font-bold">Banner Design</span>
            <span className="text-[#7E88C3] font-bold ">1 x £ 156.00</span>
          </p>
          <p className="text-[#0C0E16] font-bold">£ 156.00</p>
        </div>
      </div>

      <div className="flex items-center justify-between py-[32px] px-[24px] text-white bg-[#373B53] rounded-bl-lg rounded-br-lg">
        <p className="font-medium text-[13px]">Grand Total</p>
        <p className="font-bold text-[24px]">£ 556.00</p>
      </div>
    </>
  );
}

export default InvoiceTotal;
