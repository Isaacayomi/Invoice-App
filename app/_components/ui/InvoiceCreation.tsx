import Button from "./Button";
import { Calendar28 } from "./CustomDateInput";
import Input from "./Input";
import ItemList from "./ItemList";

function InvoiceCreation() {
  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-center md:justify-start items-start pt-[72px] md:pt-[72px] lg:pt-0 lg:left-25 scrollbar-y">
        <div className="bg-white w-full md:max-w-[616px] h-full overflow-y-auto rounded-tr-xl rounded-br-xl shadow-2xl px-6 py-6 relative md:px-[56px]">
          <div className="pb-[41px] ">
            {/* Bill From */}
            <p className="font-bold text-[24px] text-[#0C0E16] pb-[22px]">
              Edit <span className="text-[#7E88C3]">#</span>XM9141
            </p>
            <p className="font-bold text-[15px] text-[#7C5DFA] pb-[24px] tracking-[-0.25px]">
              Bill From
            </p>

            <form>
              <Input
                label="Street Address"
                type="text"
                placeholder="19 Union Terrace"
              />

              <div className="md:flex items-center justify-between">
                <div className="flex items-center gap-[23px]">
                  <div className="w-[152px] ">
                    <Input label="City" type="text" placeholder="London" />
                  </div>
                  <div className="w-[152px]">
                    <Input
                      label="Post Code"
                      width="152px"
                      type="number"
                      placeholder="E1 3EZ"
                    />
                  </div>
                </div>
                <div className="md:w-[152px]">
                  <Input
                    label="Country"
                    type="text"
                    placeholder="United Kingdom"
                  />
                </div>
              </div>
            </form>
          </div>

          <div className="pb-[41px]">
            {/* Bill To */}
            <p className="font-bold text-[15px] text-[#7C5DFA] pb-[24px] tracking-[-0.25px]">
              Bill To
            </p>

            <form action="">
              <Input
                label="Client's Name"
                type="text"
                placeholder="Alex Grim"
              />
              <Input
                label="Client's Email"
                type="email"
                placeholder="alexgrim@mail.com"
              />
              <Input
                label="Street Address"
                type="text"
                placeholder="84 Church Way"
              />

              <div className="md:flex items-center justify-between">
                <div className="flex items-center gap-[23px]">
                  <div className="w-[152px]">
                    <Input label="City" type="text" placeholder="Bradford" />
                  </div>

                  <div className="w-[152px]">
                    <Input
                      label="Post Code"
                      type="number"
                      placeholder="BD1 9PB"
                    />
                  </div>
                </div>
                <div className="md:w-[152px]">
                  <Input
                    label="Country"
                    type="text"
                    placeholder="United Kingdom"
                  />
                </div>
              </div>
            </form>
          </div>

          <div>
            <div className="md:flex items-center gap-[24px]">
              <div className="md:w-[240px]">
                <Calendar28 />
              </div>
              <div className="md:w-[240px]">
                <label className="flex flex-col  pb-[25px]">
                  <span className="text-[13px] font-medium text-[#7E88C3] mb-2">
                    Payment Terms
                  </span>

                  <select
                    name="payTerms"
                    id="payTerms"
                    className="h-[48px] px-4 rounded-lg border border-[#7E88C3]  outline-[#7E88C3] placeholder:text-[#7E88C3] focus:outline-[#DFE3FA] text-[15px] font-bold text-[#7E88C3] cursor-pointer"
                  >
                    <option value="1">Net 1 Day</option>
                    <option value="7">Net 7 Days</option>
                    <option value="14">Net 14 Days</option>
                    <option value="30">Net 30 Days</option>
                  </select>
                </label>
              </div>
            </div>

            <Input
              label="Project Description"
              type="text"
              placeholder="Graphic Design"
              className="mb-[69px]"
            />
          </div>

          {/* Item List */}
          <div>
            <ItemList />
          </div>

          {/* Invoice Creation Action */}
          <div className="flex items-center justify-end gap-[8px] pt-[30px] pb-[22px]">
            <Button
              backgroundColor="bg-[#F9FAFE] hover:bg-[#F9FAFE]/50"
              padding="py-[18px] px-[27px]"
              text="font-bold text-[15px] text-[#7E88C3] w-[96px] text-center cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              backgroundColor="bg-[#7C5DFA] hover:bg-[#7c5dfa5e]"
              padding="py-[18px] px-[27px]"
              text="font-bold text-[15px] text-white w-[138px] text-center cursor-pointer"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
export default InvoiceCreation;
