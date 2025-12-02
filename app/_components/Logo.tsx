import Image from "next/image";
import Link from "next/link";

function Logo() {
  return (
    <Link
      href="/"
      className="max-w-[72px] w-full focus:outline-none focus:border-0"
    >
      <Image
        src="/assets/logo.png"
        alt="Logo"
        height={72}
        width={72}
        quality={100}
        className="cursor-pointer"
      />
    </Link>
  );
}

export default Logo;
