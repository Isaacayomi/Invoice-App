import Actions from "./ui/Actions";

function InvoiceInfo() {
  return (
    <>
      <div className="px-[24px] bg-white py-[25px] rounded-lg mb-[56px]">
        <p className="flex flex-col pb-[30px]">
          <span className="font-bold text-[15px] text-[#0C0E16]">
            <span className="text-[#7E88C3]">#</span>XM9141
          </span>
          <span className="text-[#7E88C3] font-medium text-[13px]">
            Graphic Design
          </span>
        </p>

        <p className="flex flex-col pb-[31px] text-[13px] text-[#7E88C3] font-medium">
          <span>19 Union Terrace</span>
          <span>London</span>
          <span>E1 3EZ</span>
          <span>United Kingdom</span>
        </p>

        <div className="flex items-center gap-[62px] pb-[35px]">
          <div className="flex flex-col gap-[31px]">
            <div>
              <p className="flex justify-center flex-col gap-[13px]">
                <span className="text-[#7E88C3] font-medium text-[13px]">
                  Invoice Date
                </span>
                <span className="font-bold text-[15px] text-[#0C0E16]">
                  21 Aug 2025
                </span>
              </p>
            </div>

            <div>
              <p className="flex flex-col gap-[13px]">
                <span className="text-[#7E88C3] font-medium text-[13px]">
                  Payment Due
                </span>
                <span className="text-[#0C0E16] font-bold text-[15px]">
                  20 Sep 2021
                </span>
              </p>
            </div>
          </div>
          {/* second column */}

          <div className="flex flex-col gap-[31px]">
            <div>
              <p className="flex justify-center flex-col gap-[13px]">
                <span className="text-[#7E88C3] font-medium text-[13px]">
                  Bill To
                </span>
                <span className="font-bold text-[15px] text-[#0C0E16]">
                  Alex Grim
                </span>
              </p>
              <p className="flex flex-col text-[#7E88C3] font-medium text-[13px]  leading-[-0.1px]">
                <span>84 Church Way</span> <span>Bradford</span>{" "}
                <span>BD1 9PB</span> <span>United Kingdom</span>
              </p>
            </div>
          </div>
        </div>

        <p className="pb-[38px] flex flex-col ">
          <span className="font-medium text-[#7E88C3]">Sent to</span>
          <span className="font-bold text-[15px] text-[#0C0E16]">
            <a href="mailto:alexgrim@mail.com"></a>
            alexgrim@mail.com
          </span>
        </p>

        <div className="bg-[#F9FAFE] text-[15px]  px-[24px] py-[25px] rounded-lg ">
          <div className="flex items-center justify-between pb-[24px]">
            <p className="flex flex-col gap-[8px]">
              <span className="text-[#0C0E16] font-bold">Banner Design</span>
              <span className="text-[#7E88C3] font-bold ">1 x £ 156.00</span>
            </p>
            <p className="text-[#0C0E16] font-bold">£ 156.00</p>
          </div>
        </div>
        {/* Grand Total */}
        <div className="flex items-center justify-between py-[32px] px-[24px] text-white bg-[#373B53] rounded-bl-lg rounded-br-lg">
          <p className="font-medium text-[13px]">Grand Total</p>
          <p className="font-bold text-[24px]">£ 556.00</p>
        </div>
      </div>
      <Actions />
    </>
  );
}

export default InvoiceInfo;
