"use client";

import { useForm, useFieldArray } from "react-hook-form";
import Button from "./Button";
import { Calendar28 } from "./CustomDateInput";
import Input from "./Input";
import ItemList from "./ItemList";
import { useInvoiceContext } from "@/app/context/useInvoiceContext";
import { FormValues, SingleInvoiceType } from "@/app/types";
import { useEffect } from "react";
import { createInvoiceFromForm } from "@/app/utils/invoice";
import toast from "react-hot-toast";

function InvoiceCreationForm() {
  const {
    open,
    setOpen,
    invoices,
    currentInvoiceId,
    addInvoice,
    updateInvoice,
  } = useInvoiceContext();

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    defaultValues: {
      items: [{ name: "", quantity: 1, price: 0 }],
      address: "",
      city: "",
      code: "",
      country: "",
      clientName: "",
      clientMail: "",
      clientAddress: "",
      clientCity: "",
      clientCode: "",
      clientCountry: "",
      description: "",
      paymentTerms: "1",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const invoice: SingleInvoiceType | undefined = currentInvoiceId
    ? invoices.find((inv) => inv.id === currentInvoiceId)
    : undefined;

  const mode = currentInvoiceId ? "Edit" : "New Invoice";

  useEffect(() => {
    if (invoice) {
      // Prefill form for editing
      reset({
        address: invoice.senderAddress.street,
        city: invoice.senderAddress.city,
        code: invoice.senderAddress.postCode,
        country: invoice.senderAddress.country,

        clientName: invoice.clientName,
        clientMail: invoice.clientEmail,
        clientAddress: invoice.clientAddress.street,
        clientCity: invoice.clientAddress.city,
        clientCode: invoice.clientAddress.postCode,
        clientCountry: invoice.clientAddress.country,

        description: invoice.description,
        paymentTerms: invoice.paymentTerms ?? "1",

        items: invoice.items.length
          ? invoice.items.map((item) => ({
              name: item.name,
              quantity: item.quantity,
              price: item.price,
            }))
          : [{ name: "", quantity: 1, price: 0 }],
      });
    } else {
      // Reset for new invoice
      reset({
        address: "",
        city: "",
        code: "",
        country: "",

        clientName: "",
        clientMail: "",
        clientAddress: "",
        clientCity: "",
        clientCode: "",
        clientCountry: "",

        description: "",
        paymentTerms: "1",

        items: [{ name: "", quantity: 1, price: 0 }],
      });
    }
  }, [invoice, reset]);

  function onSubmit(data: FormValues) {
    const newInvoice = createInvoiceFromForm(data, "pending");

    if (mode === "Edit" && currentInvoiceId) {
      updateInvoice({ ...newInvoice, id: currentInvoiceId });
      toast.success("Invoice updated successfully");
    } else {
      addInvoice(newInvoice);
      toast.success("Invoice successfully sent");
    }

    setOpen(false);
    reset();
  }

  function onSubmitDraft(data: FormValues) {
    const newInvoice = createInvoiceFromForm(data, "draft");

    if (mode === "Edit" && currentInvoiceId) {
      updateInvoice({ ...newInvoice, id: currentInvoiceId });
      toast("Draft updated", { icon: "💾" });
    } else {
      addInvoice(newInvoice);
      toast("Invoice saved as draft", { icon: "💾" });
    }

    setOpen(false);
    reset();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center md:justify-start items-start pt-[72px] md:pt-[72px] lg:pt-0 lg:left-25 scrollbar-y ">
      <div className="bg-white dark:bg-[#141625] w-full md:max-w-[616px] h-full overflow-y-auto rounded-tr-xl rounded-br-xl shadow-2xl px-6 py-6 relative md:px-14 overflow-x-hidden">
        <div className="flex items-center justify-between pb-[22px]">
          <p className="font-bold text-[24px] text-[#0C0E16] dark:text-white">
            {mode}
            {mode === "Edit" && invoice && (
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
                  className="uppercase"
                  label="Post Code"
                  type="string"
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
                  className="uppercase"
                  label="Post Code"
                  type="string"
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

          <ItemList
            register={register}
            errors={errors}
            fields={fields}
            append={append}
            remove={remove}
            watch={watch}
          />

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
                onClick={handleSubmit(onSubmitDraft)}
                backgroundColor="bg-[#373B53] hover:bg-[#373B53]/50"
                padding="py-[18px] px-[25px]"
                text="font-bold text-[15px] text-[#888EB0] w-[133px] text-center"
              >
                Save as Draft
              </Button>
              <Button
                onClick={handleSubmit(onSubmit)}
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
