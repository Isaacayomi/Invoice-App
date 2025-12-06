function InvoiceDescription() {
  return (
    <>
      <div className="md:flex md:justify-between md:items-center md:px-8">
        <p className="flex flex-col pb-[30px] ">
          <span className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
            <span className="text-[#7E88C3] ">#</span>XM9141
          </span>
          <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px]">
            Graphic Design
          </span>
        </p>

        <p className="flex flex-col pb-[31px] text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] font-medium md:text-right md:leading-[-0.1px] ">
          <span>19 Union Terrace</span>
          <span>London</span>
          <span>E1 3EZ</span>
          <span>United Kingdom</span>
        </p>
      </div>

      <div className="md:flex md:gap-[118px] md:items-start md:pt-[21px] md:px-8">
        <div className="flex items-center gap-[62px] pb-[35px] md:pb-[47px]  md:gap-[118px] ">
          <div className="flex flex-col gap-[31px]">
            <div>
              <p className="flex justify-center flex-col gap-[13px]">
                <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px]">
                  Invoice Date
                </span>
                <span className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
                  21 Aug 2025
                </span>
              </p>
            </div>

            <div>
              <p className="flex flex-col gap-[13px]">
                <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px]">
                  Payment Due
                </span>
                <span className="text-[#0C0E16] dark:text-white font-bold text-[15px]">
                  20 Sep 2021
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[31px]">
            <div>
              <p className="flex justify-center flex-col gap-[13px]">
                <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px]">
                  Bill To
                </span>
                <span className="font-bold text-[15px] dark:text-white text-[#0C0E16] md:pb-[7px]">
                  Alex Grim
                </span>
              </p>
              <p className="flex flex-col text-[#7E88C3] dark:text-[#DFE3FA] font-medium text-[13px] leading-[-0.1px]">
                <span>84 Church Way</span>
                <span>Bradford</span>
                <span>BD1 9PB</span>
                <span>United Kingdom</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pb-[38px] flex flex-col md:pb-0">
          <p className="font-medium text-[#7E88C3] dark:text-[#DFE3FA] text-[13px]">
            Sent to
          </p>
          <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
            <a href="mailto:alexgrim@mail.com">alexgrim@mail.com</a>
          </p>
        </div>
      </div>
    </>
  );
}
export default InvoiceDescription;
