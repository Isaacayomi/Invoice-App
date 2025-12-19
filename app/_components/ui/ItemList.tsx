import Image from "next/image";
import Input from "./Input";
import { ItemListProps } from "@/app/types";

function ItemList({
  register,
  errors,
  fields,
  append,
  remove,
  watch,
}: ItemListProps) {
  return (
    <div className="pb-[29px]">
      <p className="font-bold text-[18px] text-[#7C5DFA] pb-6 tracking-[-0.25px]">
        Item List
      </p>

      {fields.map((field, index) => {
        const quantity = watch(`items.${index}.quantity`) || 0;
        const price = watch(`items.${index}.price`) || 0;
        const total = quantity * price;

        return (
          <div
            key={field.id}
            className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-4"
          >
            <div className="w-full md:w-[214px]">
              <Input
                label="Item Name"
                placeholder="Banner Design"
                register={register(`items.${index}.name`, {
                  required: "Can't be empty",
                })}
                error={errors?.items?.[index]?.name?.message}
              />
            </div>

            <div className="w-full md:w-16">
              <Input
                label="Qty."
                type="number"
                register={register(`items.${index}.quantity`, {
                  required: "Can't be empty",
                  valueAsNumber: true,
                })}
                error={errors?.items?.[index]?.quantity?.message}
              />
            </div>

            <div className="w-full md:w-[100px]">
              <Input
                label="Price"
                type="number"
                register={register(`items.${index}.price`, {
                  required: "Can't be empty",
                  valueAsNumber: true,
                })}
                error={errors?.items?.[index]?.price?.message}
              />
            </div>

            <div className="w-full md:w-[100px]">
              <Input
                label="Total"
                readOnly
                value={total}
                className="border-none outline-none text-left pl-0 pr-0"
              />
            </div>

            <Image
              src="/assets/icon-delete.svg"
              alt="Delete icon"
              width={12.44}
              height={16}
              className="cursor-pointer"
              onClick={() => remove(index)}
            />
          </div>
        );
      })}

      <div
        onClick={() => append({ name: "", quantity: 1, price: 0 })}
        className="hover:cursor-pointer flex items-center justify-center gap-2 bg-[#F9FAFE] dark:placeholder:text-white dark:bg-[#252945] dark:text-[#DFE3FA] rounded-full w-full mx-auto text-center font-bold text-[15px] text-[#7E88C3] dark:hover:bg-[#7E88C3] dark:hover:text-[#F9FAFE] hover:bg-[#7E88C3] hover:text-[#F9FAFE] py-[18px] md:max-w-[504px] mt-6"
      >
        <span>+</span>
        <span>Add New Item</span>
      </div>
    </div>
  );
}

export default ItemList;
