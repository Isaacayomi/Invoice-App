"use client";

import { useInvoiceContext } from "../context/useInvoiceContext";
import Image from "next/image";
import Logo from "./Logo";
import Avatar from "./ui/Avatar";
import { SessionProvider, signOut } from "next-auth/react";
import { IoIosLogOut } from "react-icons/io";
import { usePathname } from "next/navigation";

function Header() {
  const pathName = usePathname();
  const { toggleTheme, setToggleTheme } = useInvoiceContext();

  return (
    <SessionProvider>
      <div className="w-full mx-auto flex items-center justify-between bg-[#373B53] dark:bg-[#1E2139] mb-8.25 lg:flex-col lg:justify-between lg:h-screen lg:mb-0 sticky top-0 z-99999">
        <Logo />
        <div className="flex items-center gap-[24.01px] pr-6 lg:flex-col lg:justify-center lg:items-center lg:gap-0 lg:pr-0">
          <Image
            src={
              !toggleTheme ? "/assets/icon-moon.svg" : "/assets/icon-sun.svg"
            }
            width={19.99}
            height={19.99}
            alt="Mode icon"
            className="lg:cursor-pointer"
            onClick={() => setToggleTheme((theme) => !theme)}
          />

          <div className="w-px h-18 lg:rotate-90 bg-[#494E6E]"></div>

          <Avatar />
          {pathName === "/signin" ? null : (
            <>
              <div className="w-px h-18 lg:rotate-90 bg-[#494E6E]"></div>

              <IoIosLogOut
                onClick={() => signOut({ callbackUrl: "/signin" })}
              />
            </>
          )}
        </div>
      </div>
    </SessionProvider>
  );
}
export default Header;
