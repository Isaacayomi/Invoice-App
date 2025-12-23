import {
  FieldArrayWithId,
  FieldErrors,
  UseFieldArrayAppend,
  UseFieldArrayRemove,
  UseFormRegister,
  UseFormRegisterReturn,
  UseFormWatch,
} from "react-hook-form";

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
  address: string;
  city: string;
  country: string;
  clientCity: string;
  clientCode: string;
  clientCountry: string;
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
  paymentTerms: string;
};

export type InvoiceContextType = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleTheme: boolean;
  setToggleTheme: React.Dispatch<React.SetStateAction<boolean>>;
  currentInvoiceId: string | null;
  setCurrentInvoiceId: React.Dispatch<React.SetStateAction<string | null>>;
  invoices: SingleInvoiceType[];
  setInvoices: React.Dispatch<React.SetStateAction<SingleInvoiceType[]>>;
  addInvoice: (invoice: SingleInvoiceType) => void;
  numItemList: number;
  setNumItemList: (num: number) => void;
  updateInvoice: (invoice: SingleInvoiceType) => void;
  openFilter: boolean;
  setOpenFilter: React.Dispatch<React.SetStateAction<boolean>>;
  selectedStatuses: string[];
  setSelectedStatuses: React.Dispatch<React.SetStateAction<string[]>>;
  filteredInvoices: SingleInvoiceType[];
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
  error?: string;
  value?: number;
  readOnly?: true;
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

export type FormValues = {
  address: string;
  city: string;
  code: string;
  country: string;

  clientName: string;
  clientMail: string;
  clientAddress: string;
  clientCity: string;
  clientCode: string;
  clientCountry: string;

  description: string;
  paymentTerms: string;

  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
};

export type ItemListProps = {
  register: UseFormRegister<FormValues>;
  errors: FieldErrors<FormValues>;
  watch: UseFormWatch<FormValues>;
  fields: FieldArrayWithId<FormValues, "items", "id">[];
  append: UseFieldArrayAppend<FormValues, "items">;
  remove: UseFieldArrayRemove;
};
