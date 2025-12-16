"use client";

import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import Button from "./Button";
import { Calendar28 } from "./CustomDateInput";
import Input from "./Input";
import ItemList from "./ItemList";
import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import { FormValues, SingleInvoiceType } from "@/app/types";
import { useEffect } from "react";
import { addDays } from "@/app/utils/date";

function InvoiceCreationForm() {
  const { open, setOpen, invoices, currentInvoiceId, addInvoice } =
    useInvoiceContext();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
    // reset,
  } = useForm<FormValues>();

  function onSubmit(data: FormValues) {
    const createdAt = new Date();

    const paymentDue = addDays(createdAt, Number(data.paymentTerms))
      .toISOString()
      .split("T")[0];

    const newInvoice: SingleInvoiceType = {
      id: crypto.randomUUID().slice(0, 6).toUpperCase(),
      status: "paid",
      clientName: data.clientName,
      clientEmail: data.clientMail,
      description: data.description,
      paymentDue,
      createdAt: new Date().toISOString().split("T")[0],

      senderAddress: {
        street: data.address,
        city: data.city,
        postCode: data.code,
        country: data.country,
      },

      clientAddress: {
        street: data.clientAddress,
        city: data.clientCity,
        postCode: data.clientCode,
        country: data.clientCountry,
      },

      items: [
        {
          name: data.itemName,
          quantity: Number(data.quantity),
          price: Number(data.price),
          total,
        },
      ],

      total,
    };

    addInvoice(newInvoice);
    setOpen(false);
    console.log(data);
  }

  const quantity = watch("quantity") || 0;
  const price = watch("price") || 0;
  const total = Number(quantity) * Number(price);

  useEffect(() => {
    setValue("total", Number(quantity) * Number(price));
  }, [quantity, price, setValue]);

  const pathName = usePathname();
  const mode = pathName === "/" ? "New Invoice" : "Edit";

  const invoice: SingleInvoiceType | undefined =
    mode !== "New Invoice" && currentInvoiceId
      ? invoices.find((inv) => inv.id === currentInvoiceId)
      : undefined;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center md:justify-start items-start pt-[72px] md:pt-[72px] lg:pt-0 lg:left-25 scrollbar-y ">
      <div className="bg-white dark:bg-[#141625] w-full md:max-w-[616px] h-full overflow-y-auto rounded-tr-xl rounded-br-xl shadow-2xl px-6 py-6 relative md:px-14 overflow-x-hidden">
        <div className="flex items-center justify-between pb-[22px]">
          <p className="font-bold text-[24px] text-[#0C0E16] dark:text-white">
            {mode}{" "}
            {mode !== "New Invoice" && invoice && (
              <span className="text-[#7E88C3]"> #{invoice.id}</span>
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

        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Street Address"
            type="text"
            placeholder="19 Union Terrace"
            register={register("address", { required: "Can't be empty" })}
            error={errors.address?.message}
          />

          <div className="md:flex items-center justify-between">
            <div className="flex items-center gap-[23px]">
              <div className="w-[152px] ">
                <Input
                  label="City"
                  type="text"
                  placeholder="London"
                  register={register("city", { required: "Can't be empty" })}
                  error={errors.city?.message}
                />
              </div>
              <div className="w-[152px]">
                <Input
                  label="Post Code"
                  type="number"
                  placeholder="E1 3EZ"
                  register={register("code", { required: "Can't be empty" })}
                  error={errors.code?.message}
                />
              </div>
            </div>
            <div className="md:w-[152px]">
              <Input
                label="Country"
                type="text"
                placeholder="United Kingdom"
                register={register("country", { required: "Can't be empty" })}
                error={errors.country?.message}
              />
            </div>
          </div>

          <p className="font-bold text-[15px] text-[#7C5DFA] pb-6 tracking-[-0.25px]">
            Bill To
          </p>

          <Input
            label="Client's Name"
            type="text"
            placeholder="Alex Grim"
            register={register("clientName", { required: "Can't be empty" })}
            error={errors.clientName?.message}
          />
          <Input
            label="Client's Email"
            type="email"
            placeholder="alexgrim@mail.com"
            register={register("clientMail", {
              required: "Can't be empty",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email",
              },
            })}
            error={errors.clientMail?.message}
          />
          <Input
            label="Street Address"
            type="text"
            placeholder="84 Church Way"
            register={register("clientAddress", { required: "Can't be empty" })}
            error={errors.clientAddress?.message}
          />

          <div className="md:flex items-center justify-between">
            <div className="flex items-center gap-[23px]">
              <div className="w-[152px]">
                <Input
                  label="City"
                  type="text"
                  placeholder="Bradford"
                  register={register("clientCity", {
                    required: "Can't be empty",
                  })}
                  error={errors.clientCity?.message}
                />
              </div>
              <div className="w-[152px]">
                <Input
                  label="Post Code"
                  type="number"
                  placeholder="BD1 9PB"
                  register={register("clientCode", {
                    required: "Can't be empty",
                  })}
                  error={errors.clientCode?.message}
                />
              </div>
            </div>
            <div className="md:w-[152px]">
              <Input
                label="Country"
                type="text"
                placeholder="United Kingdom"
                register={register("clientCountry", {
                  required: "Can't be empty",
                })}
                error={errors.clientCountry?.message}
              />
            </div>
          </div>

          <div className="md:flex items-center gap-6">
            <div className="md:w-60">
              <Calendar28 />
            </div>
            <div className="md:w-60">
              <label className="flex flex-col pb-[25px]">
                <span className="text-[13px] font-medium text-[#7E88C3] dark:text-[#DFE3FA] mb-2">
                  Payment Terms
                </span>
                <select
                  {...register("paymentTerms")}
                  className="dark:bg-[#252945] h-12 px-4 rounded-lg border border-[#7E88C3] outline-[#7E88C3] placeholder:text-[#7E88C3] focus:outline-[#DFE3FA] text-[15px] font-bold text-[#7E88C3] cursor-pointer"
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
            register={register("description", { required: "Can't be empty" })}
            error={errors.description?.message}
          />

          <ItemList register={register} errors={errors} total={total} />

          <div className="flex items-center justify-between pt-[30px] pb-[22px]">
            <Button
              onClick={() => setOpen(false)}
              backgroundColor="bg-[#F9FAFE] hover:bg-[#F9FAFE]/50"
              padding="py-[18px] px-[27px]"
              text="font-bold text-[15px] text-[#7E88C3] w-[96px] text-center cursor-pointer"
            >
              {mode === "Edit" ? "Cancel" : "Discard"}
            </Button>

            <div className="flex items-center gap-2">
              <Button
                backgroundColor="bg-[#373B53] hover:bg-[#373B53]/50"
                padding="py-[18px] px-[25px]"
                text="font-bold text-[15px] text-[#888EB0] w-[133px] text-center"
              >
                Save as Draft
              </Button>
              <Button
                onClick={() => {
                  handleSubmit(onSubmit);
                  // reset();
                  // setOpen(false);
                }}
                backgroundColor="bg-[#7C5DFA] hover:bg-[#7C5DFA]/50"
                padding="py-[18px] px-[25px]"
                text="font-bold text-[15px] text-white w-[128px]"
              >
                Save & Send
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InvoiceCreationForm;
