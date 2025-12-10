import Image from "next/image";
import Input from "./Input";
import { FormValues } from "@/app/types";
import { useForm } from "react-hook-form";

function ItemList() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();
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
          register={register("itemName", { required: "Can't be empty" })}
          error={errors.itemName?.message}
        />

        <div className="flex items-center gap-4">
          <div className="w-16">
            <Input
              label="Qty."
              type="number"
              placeholder="1"
              register={register("quantity", { required: "Can't be empty" })}
              error={errors.quantity?.message}
            />
          </div>
          <div className="w-[100px]">
            <Input
              type="number"
              label="Price"
              placeholder="156.00"
              register={register("price", { required: "Can't be empty" })}
              error={errors.price?.message}
            />
          </div>
          <div className="w-[100px]">
            <Input
              label="Total"
              type="number"
              disabled
              className="border-none outline-none text-left pl-0"
              placeholder="156.00"
              register={register("total", { required: "Can't be empty" })}
              error={errors.total?.message}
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
      <div className="hidden md:flex items-center gap-4 pb-[29px]">
        <div className="w-[214px]">
          <Input
            label="Item Name"
            type="text"
            placeholder="Banner Design"
            register={register("itemName", { required: "Can't be empty" })}
            error={errors.itemName?.message}
          />
        </div>
        <div className="md:w-[60px]">
          <Input
            label="Qty."
            type="number"
            placeholder="1"
            register={register("quantity", { required: "Can't be empty" })}
            error={errors.quantity?.message}
          />
        </div>
        <div className="w-[100px]">
          <Input
            label="Price"
            type="number"
            placeholder="156.00"
            register={register("price", { required: "Can't be empty" })}
            error={errors.price?.message}
          />
        </div>
        <div className="w-[100px]">
          <Input
            label="Total"
            type="number"
            placeholder="156.00"
            disabled
            className="border-none outline-none text-left pl-0 pr-0"
            register={register("total", { required: "Can't be empty" })}
            error={errors.total?.message}
          />
        </div>
        <Image
          src="/assets/icon-delete.svg"
          alt="Delete icon"
          width={12.44}
          height={16}
          className="cursor-pointer -ml-4"
        />
      </div>

      <button className="hover:cursor-pointer flex items-center justify-center gap-2 bg-[#F9FAFE] dark:placeholder:text-white dark:bg-[#252945] dark:text-[#DFE3FA] rounded-full w-full mx-auto text-center font-bold text-[15px] text-[#7E88C3] dark:hover:bg-[#7E88C3] dark:hover:text-[#F9FAFE] hover:bg-[#7E88C3] hover:text-[#F9FAFE] py-[18px] md:max-w-[504px] mb-[47px]">
        <span>+</span>
        <span>Add New Item</span>
      </button>
    </>
  );
}

export default ItemList;
