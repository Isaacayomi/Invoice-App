import { auth } from "@/_lib/auth";
import Image from "next/image";

export default async function Avatar() {
  const session = await auth();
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
