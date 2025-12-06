function InvoiceTotal() {
  return (
    <>
      <div className="bg-[#F9FAFE] dark:bg-[#252945] text-[15px] px-6 py-[25px] rounded-lg ">
        <div className="flex items-center justify-between pb-6 md:hidden">
          <p className="flex flex-col gap-2">
            <span className="text-[#0C0E16] dark:text-white font-bold">
              Banner Design
            </span>
            <span className="text-[#7E88C3] dark:text-[#DFE3FA] font-bold ">
              1 x £ 156.00
            </span>
          </p>
          <p className="text-[#0C0E16] dark:text-white font-bold">£ 156.00</p>
        </div>

        {/* Desktop InvoiceTotal Table */}
        <table className="w-full hidden md:table ">
          <thead>
            <tr className="text-[#7E88C3] dark:text-[#DFE3FA] text-[13px]">
              <th className="text-left pb-6 font-medium">Item Name</th>
              <th className="text-right pb-6 font-medium">QTY.</th>
              <th className="text-right pb-6 font-medium">Price</th>
              <th className="text-right pb-6 font-medium">Total</th>
            </tr>
          </thead>

          <tbody className="text-[15px] font-bold text-[#0C0E16] dark:text-white ">
            <tr>
              <td className="pb-6">Banner Design</td>
              <td className="text-right pb-6 text-[#7E88C3] dark:text-white font-bold text-[15px]">
                2
              </td>
              <td className="text-right pb-6 text-[#7E88C3] dark:text-white font-bold text-[15px]">
                £ 221.00
              </td>
              <td className="text-right pb-6 font-bold text-[15px]">
                £ 442.00
              </td>
            </tr>

            <tr>
              <td className="pb-6">Logo Design</td>
              <td className="text-right pb-6 text-[#7E88C3] text-[#7E88C3] dark:text-white font-bold text-[15px]">
                1
              </td>
              <td className="text-right pb-6 text-[#7E88C3] text-[#7E88C3] dark:text-white font-bold">
                £ 310.00
              </td>
              <td className="text-right pb-6 ">£ 310.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between py-8 px-6 text-white bg-[#373B53] dark:bg-[#0C0E16] rounded-bl-lg rounded-br-lg">
        <p className="font-medium text-[13px]">Grand Total</p>
        <p className="font-bold text-[24px]">£ 556.00</p>
      </div>
    </>
  );
}

export default InvoiceTotal;
