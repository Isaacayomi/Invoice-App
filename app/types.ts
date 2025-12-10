import { FieldError, UseFormRegisterReturn } from "react-hook-form";

export type AddressType = {
  street: string;
  city: string;
  postCode: string;
  country: string;
};

export type ItemsType = {
  name: string;
  quantity: number;
  price: number;
  total: number;
};

export type SingleInvoiceType = {
  clientName: string;
  status: string;
  id: string;
  description: string;
  total: number;
  paymentDue: string;
  createdAt: string;
  clientEmail: string;
  senderAddress: AddressType;
  clientAddress: AddressType;
  items: ItemsType[];
};

export type InvoiceContextType = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleTheme: boolean;
  setToggleTheme: React.Dispatch<React.SetStateAction<boolean>>;
  currentInvoiceId: string | null;
  setCurrentInvoiceId: React.Dispatch<React.SetStateAction<string | null>>;
  invoices: SingleInvoiceType[];
};

export type ProviderProps = {
  children: React.ReactNode;
};

export type InvoiceParams = {
  params: {
    id: string;
  };
};

export type InfoProp = {
  id: string;
};

export type ButtonProp = {
  children: React.ReactNode;
  backgroundColor: string;
  padding?: string;
  text?: string;
  onClick?: () => void;
};
export type InputProps = {
  width?: string;
  className?: string;
  label: string;
  type?: string;
  placeholder?: string;
  disabled?: true;
  register?: UseFormRegisterReturn;
  error?: FieldError;
};
export type InvoiceCardProp = {
  invoice: {
    id: string;
    paymentDue: string;
    clientName: string;
    total: number;
  };
  children: React.ReactNode;
};

export type InvoiceDescriptionProps = {
  invoice: SingleInvoiceType;
};

export type ActionBarProps = {
  invoice: SingleInvoiceType;
};
