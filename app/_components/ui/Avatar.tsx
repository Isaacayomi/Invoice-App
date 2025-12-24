"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";

export default function Avatar() {
  const { data: session } = useSession();
  const user = session?.user;

  return (
    <Image
      src={user?.image || "/assets/image-avatar.jpg"}
      alt={`Avatar of ${user?.name || "User"}`}
      width={32}
      height={32}
      className="rounded-full lg:cursor-pointer"
    />
  );
}
