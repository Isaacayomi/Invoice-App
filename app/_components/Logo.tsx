"use client";

import Image from "next/image";
import Link from "next/link";

function Logo() {
  return (
    <Link
      href="/invoices"
      aria-label="Home"
      className="focus:outline-none focus:border-0"
    >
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
    </Link>
  );
}

export default Logo;
