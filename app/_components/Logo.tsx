"use client";

import Image from "next/image";

function Logo() {
  return (
    <div aria-label="Home" className="focus:outline-none focus:border-0">
      <Image
        src="/assets/logo.png"
        alt="Logo"
        height={72}
        width={72}
        // quality={100}
        className="lg:hidden cursor-pointer"
      />
      <Image
        src="/assets/logo-desktop.png"
        alt="Logo"
        height={103}
        width={103}
        // quality={100}
        className="hidden lg:block cursor-pointer"
      />
    </div>
  );
}

export default Logo;
