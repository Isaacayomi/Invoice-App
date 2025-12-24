"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";

export default function Avatar() {
  const { data: session } = useSession();

  if (!session) return null; 

  return (
    <Image
      src={session.user?.image || "/assets/image-avatar.jpg"}
      alt={session.user?.name || "Avatar"}
      width={32}
      height={32}
      className="rounded-full"
    />
  );
}
