"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";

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
