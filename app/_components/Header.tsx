"use client";

import Image from "next/image";
import Logo from "./Logo";
import { useInvoiceContext } from "../context/useInvoiceContext";

function Header() {
  const { toggleTheme, setToggleTheme } = useInvoiceContext();

  return (
    <div className="w-full mx-auto flex items-center justify-between bg-[#373B53] dark:bg-[#1E2139] mb-[33px] lg:flex-col lg:justify-between lg:h-screen lg:mb-0 sticky top-0">
      <Logo />
      <div
        onClick={() => setToggleTheme((theme) => !theme)}
        className="flex items-center gap-[24.01px] pr-6 lg:flex-col lg:justify-center lg:items-center lg:gap-0 lg:pr-0"
      >
        <Image
          src={!toggleTheme ? "/assets/icon-moon.svg" : "/assets/icon-sun.svg"}
          width={19.99}
          height={19.99}
          alt="Mode icon"
          className="lg:cursor-pointer"
        />

        <div className="w-px h-[72px] lg:rotate-90 bg-[#494E6E]"></div>

        <Image
          src="/assets/image-avatar.jpg"
          alt="Avatar"
          width={32}
          height={32}
          className="rounded-full lg:cursor-pointer"
        />
      </div>
    </div>
  );
}
export default Header;
