import Image from "next/image";
import Input from "./Input";

function ItemList() {
  return (
    <div className=" pb-[29px]">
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
          <Input className="" label="Qty." type="text" placeholder="1" />
        </div>
        <div className="w-[100px]">
          <Input type="number" label="Price" placeholder="156.00" />
        </div>
        <div className="w-[100px]">
          <Input
            label="Total"
            type="number"
            disabled={true}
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

      <button className="flex items-center justify-center gap-2 bg-[#F9FAFE] rounded-lg max-w-[327px] w-full mx-auto text-center font-bold text-[15px] text-[#7E88C3] py-[18px] md:max-w-[504px]">
        <span>+</span>
        <span>Add New Item</span>
      </button>
    </div>
  );
}

export default ItemList;
