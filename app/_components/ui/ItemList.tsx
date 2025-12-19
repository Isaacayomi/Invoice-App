import Image from "next/image";
import Input from "./Input";
import { ItemListProps } from "@/app/types";
import { useInvoiceContext } from "@/app/context/useInvoiceContext";

function ItemList({ register, errors, total }: ItemListProps) {
  const { numItemList, setNumItemList } = useInvoiceContext();
  function handleAddList() {
    setNumItemList(numItemList + 1);
    console.log(numItemList);
  }

  function handleRemoveList() {
    if (numItemList > 1) setNumItemList(numItemList - 1);
  }

  return (
    <div className="pb-[29px]">
      <p className="font-bold text-[18px] text-[#7C5DFA] pb-6 tracking-[-0.25px]">
        Item List
      </p>

      {Array.from({ length: numItemList }, (_, index) => (
        <div key={index}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="w-full md:w-[214px]">
              <Input
                label="Item Name"
                type="text"
                placeholder="Banner Design"
                register={register("itemName", { required: "Can't be empty" })}
                error={errors.itemName?.message}
              />
            </div>

            <div className="w-full md:w-16">
              <Input
                label="Qty."
                type="number"
                placeholder="1"
                register={register("quantity", { required: "Can't be empty" })}
                error={errors.quantity?.message}
              />
            </div>

            <div className="w-full md:w-[100px]">
              <Input
                label="Price"
                type="number"
                placeholder="156.00"
                register={register("price", { required: "Can't be empty" })}
                error={errors.price?.message}
              />
            </div>

            <div className="w-full md:w-[100px]">
              <Input
                label="Total"
                type="number"
                placeholder="156.00"
                readOnly
                value={total}
                className="border-none outline-none text-left pl-0 pr-0"
              />
            </div>

            <Image
              aria-label="button"
              src="/assets/icon-delete.svg"
              alt="Delete icon"
              width={12.44}
              height={16}
              className="cursor-pointer"
              onClick={handleRemoveList}
            />
          </div>
        </div>
      ))}

      <div
        onClick={handleAddList}
        aria-label="button"
        className="hover:cursor-pointer flex items-center justify-center gap-2 bg-[#F9FAFE] dark:placeholder:text-white dark:bg-[#252945] dark:text-[#DFE3FA] rounded-full w-full mx-auto text-center font-bold text-[15px] text-[#7E88C3] dark:hover:bg-[#7E88C3] dark:hover:text-[#F9FAFE] hover:bg-[#7E88C3] hover:text-[#F9FAFE] py-[18px] md:max-w-[504px] mt-6"
      >
        <span>+</span>
        <span>Add New Item</span>
      </div>
    </div>
  );
}

export default ItemList;
