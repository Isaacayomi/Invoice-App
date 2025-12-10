"use client";

import { usePathname } from "next/navigation";
import Button from "./Button";
import { Calendar28 } from "./CustomDateInput";
import Input from "./Input";
import ItemList from "./ItemList";
import { useInvoiceContext } from "@/app/context/useInvoiceContext";

function InvoiceCreationForm() {
  const { open, setOpen } = useInvoiceContext();

  let mode = "Edit";
  const pathName = usePathname();

  if (pathName === "/") {
    mode = "New Invoice";
  }

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-center md:justify-start items-start pt-[72px] md:pt-[72px] lg:pt-0 lg:left-25 scrollbar-y ">
          <div className="bg-white dark:bg-[#141625] w-full md:max-w-[616px] h-full overflow-y-auto rounded-tr-xl rounded-br-xl shadow-2xl px-6 py-6 relative md:px-14 overflow-x-hidden">
            <div className="pb-[41px] ">
              {/* Bill From */}
              <div className="flex items-center justify-between pb-[22px]">
                <p className="font-bold text-[24px] text-[#0C0E16] dark:text-white">
                  {mode}

                  {mode === "New Invoice" ? (
                    ""
                  ) : (
                    <>
                      <span className="text-[#7E88C3]"> #</span>
                      <span>XM9141</span>
                    </>
                  )}
                </p>

                <button
                  onClick={() => setOpen(false)}
                  className="cursor-pointer text-[#7E88C3] hover:text-[#0C0E16] font-bold text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="font-bold text-[15px] text-[#7C5DFA] pb-6 tracking-[-0.25px]">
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
              <p className="font-bold text-[15px] text-[#7C5DFA] pb-6 tracking-[-0.25px]">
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
              <div className="md:flex items-center gap-6">
                <div className="md:w-60">
                  <Calendar28 />
                </div>
                <div className="md:w-60">
                  <label className="flex flex-col  pb-[25px]">
                    <span className="text-[13px] font-medium text-[#7E88C3] dark:text-[#DFE3FA] mb-2">
                      Payment Terms
                    </span>

                    <select
                      name="payTerms"
                      id="payTerms"
                      className=" dark:bg-[#252945] h-12 px-4 rounded-lg border border-[#7E88C3]  outline-[#7E88C3] placeholder:text-[#7E88C3] focus:outline-[#DFE3FA] text-[15px] font-bold text-[#7E88C3] cursor-pointer"
                    >
                      <option
                        value="1"
                        className="dark:text-[#7E88C3] font-bold"
                      >
                        Net 1 Day
                      </option>
                      <option
                        value="7"
                        className="dark:text-[#7E88C3] font-bold"
                      >
                        Net 7 Days
                      </option>
                      <option
                        value="14"
                        className="dark:text-[#7E88C3] font-bold"
                      >
                        Net 14 Days
                      </option>
                      <option
                        value="30"
                        className="dark:text-[#7E88C3] font-bold"
                      >
                        Net 30 Days
                      </option>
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
            {mode === "Edit" ? (
              <div className="flex items-center justify-end gap-2 pt-[30px] pb-[22px]">
                <Button
                  onClick={() => setOpen((open) => !open)}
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
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <Button
                    onClick={() => setOpen(false)}
                    backgroundColor="bg-[#F9FAFE]"
                    padding="py-[18px] px-[25px] "
                    text="font-bold text-[15px] text-[#7E88C3]"
                  >
                    Discard
                  </Button>
                </div>
                <div className="flex items-center  gap-2">
                  <Button
                    backgroundColor="bg-[#373B53] hover:bg-[#373B53]/50"
                    padding="py-[18px] px-[25px] "
                    text="font-bold text-[15px] text-center text-[#888EB0] w-[133px]"
                  >
                    Save as Draft
                  </Button>
                  <Button
                    backgroundColor="bg-[#7C5DFA] hover:bg-[#7C5DFA]/50"
                    padding="py-[18px] px-[25px]"
                    text="font-bold text-[15px] text-white w-[128px]"
                  >
                    Save & Send
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
export default InvoiceCreationForm;
