type ButtonProp = {
  children: React.ReactNode;
};

function Button({ children }: ButtonProp) {
  return (
    <button className="bg-[#7C5DFA] transition-all duration-75 hover:bg-[#9277FF] lg:hover:cursor-pointer flex items-center pl-1.5 pr-[15px] py-1.5 rounded-full  justify-center gap-2 md:pr-[17px] md:pl-2 focus:outline-amber-50">
      {children}
    </button>
  );
}
export default Button;
