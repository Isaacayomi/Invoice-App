type ButtonProp = {
  children: React.ReactNode;
  backgroundColor: string;
  padding?: string;
  text?: string;
  onClick?: () => void;
};

function Button({
  children,
  backgroundColor,
  padding,
  text,
  onClick,
}: ButtonProp) {
  return (
    <button
      onClick={onClick}
      className={`transition-all duration-75  lg:hover:cursor-pointer flex items-center px-1.5 pr-[15px] py-1.5 rounded-full  justify-center gap-2 md:pr-[17px] md:pl-2 focus:outline-amber-50 ${backgroundColor} ${padding} ${text}`}
    >
      {children}
    </button>
  );
}
export default Button;
