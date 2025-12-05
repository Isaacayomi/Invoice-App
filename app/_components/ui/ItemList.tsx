import Image from "next/image";
import Input from "./Input";

function ItemList() {
  return (
    <>
      {/* Mobile inputs */}
      <div className="pb-[29px] md:hidden">
        <p className="font-bold text-[18px] text-[#7E88C3] pb-[22px]">
          Item List
        </p>

        <Input
          type="text"
          label="Item Name"
          placeholder="Banner Design"
          className="pb-[25px]"
        />

        <div className="flex items-center gap-[16px]">
          <div className="w-[64px]">
            <Input label="Qty." type="text" placeholder="1" />
          </div>
          <div className="w-[100px]">
            <Input type="number" label="Price" placeholder="156.00" />
          </div>
          <div className="w-[100px]">
            <Input
              label="Total"
              type="number"
              disabled
              className="border-none outline-none text-left pl-0"
              placeholder="156.00"
            />
          </div>
          <Image
            src="/assets/icon-delete.svg"
            alt="Delete icon"
            width={12.44}
            height={16}
            className="cursor-pointer"
          />
        </div>
      </div>

      {/* Tablet / Desktop inputs */}
      <div className="hidden md:flex items-center gap-[16px] pb-[29px]">
        <div className="w-[214px]">
          <Input label="Item Name" type="text" placeholder="Banner Design" />
        </div>
        <div className="md:w-[60px]">
          <Input
            label="Qty."
            type="number"
            placeholder="1"
            // className="px-2 py-[10px]"
          />
        </div>
        <div className="w-[100px]">
          <Input label="Price" type="number" placeholder="156.00" />
        </div>
        <div className="w-[100px]">
          <Input
            label="Total"
            type="number"
            placeholder="156.00"
            disabled
            className="border-none outline-none text-left pl-0 pr-0"
          />
        </div>
        <Image
          src="/assets/icon-delete.svg"
          alt="Delete icon"
          width={12.44}
          height={16}
          className="cursor-pointer ml-[-1rem]"
        />
      </div>

      <button className="flex items-center justify-center gap-2 bg-[#F9FAFE] rounded-lg w-full mx-auto text-center font-bold text-[15px] text-[#7E88C3] py-[18px] md:max-w-[504px] mb-[47px]">
        <span>+</span>
        <span>Add New Item</span>
      </button>
    </>
  );
}

export default ItemList;
