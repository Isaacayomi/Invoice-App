type InputProps = {
  width?: string;
  className?: string;
  label: string;
  type?: string;
  placeholder?: string;
  disabled?: true;
};

function Input({
  width,
  className,
  label,
  type,
  placeholder,
  disabled,
}: InputProps) {
  return (
    <div className={`flex flex-col justify-center pb-[25px] ${width}`}>
      <label
        htmlFor={label}
        className="font-medium text-[13px] tracking-[-0.1px] leading-[15px] text-[#7E88C3] dark:text-[#DFE3FA] pb-[9px]"
      >
        {label}
      </label>
      <input
        type={type}
        // type="text"
        disabled={disabled}
        placeholder={placeholder}
        className={`${className} dark:bg-[#252945]  rounded-md font-bold text-[15px] leading-[15px] tracking-[-0.25px] text-[#0C0E16]  border border-[#DFE3FA] dark:border-[#1E2139] dark:outline-[#1E2139] dark:text-white outine-[#DFE3FA] pl-2.5 pr-2.5 py-[18px] placeholder:text-[#7E88C3] focus:outline-[#DFE3FA]`}
      />
    </div>
  );
}

export default Input;
