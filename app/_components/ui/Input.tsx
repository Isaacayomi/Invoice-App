import { InputProps } from "@/app/types";

function Input({
  width,
  className,
  label,
  type,
  placeholder,
  disabled,
  register,
  error,
  readOnly,
  value,
}: InputProps) {
  return (
    <div className={`flex flex-col justify-center pb-[25px] ${width}`}>
      {label && (
        <label
          htmlFor={register?.name}
          className="font-medium text-[13px] tracking-[-0.1px] leading-[15px] text-[#7E88C3] dark:text-[#DFE3FA] pb-[9px]"
        >
          {label}
        </label>
      )}

      <input
        id={register?.name}
        type={type}
        disabled={disabled}
        placeholder={placeholder}
        readOnly={readOnly}
        value={value} // controlled input
        {...(register || {})} // register last!
        className={`${className} dark:bg-[#252945] rounded-md font-bold text-[15px] leading-[15px] tracking-[-0.25px] text-[#0C0E16] border border-[#DFE3FA] dark:border-[#1E2139] dark:outline-[#1E2139] dark:text-white outline-[#DFE3FA] pl-2.5 pr-2.5 py-[18px] placeholder:text-[#7E88C3] focus:outline-[#DFE3FA]`}
      />

      {error && <span className="text-red-500 text-[12px] mt-1">{error}</span>}
    </div>
  );
}

export default Input;
