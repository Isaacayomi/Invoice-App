"use client";

import { signIn, useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import Image from "next/image";

export default function SignInPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/");
    }
  }, [status, router]);

  // Render the sign-in card immediately (it is the LCP content) instead of
  // gating it on the client session check; authenticated users are still
  // redirected by the effect above once the session resolves.
  if (session) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F8FB] dark:bg-[#0c0e16] px-4">
      <div className="bg-white dark:bg-[#1a1c2b] shadow-lg rounded-xl p-12 max-w-sm w-full flex flex-col items-center text-center">
        <Image
          src="/assets/logo.png"
          alt="Logo"
          height={72}
          width={72}
          priority
          sizes="72px"
          className="w-auto mb-6"
        />

        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Sign in to manage your invoices easily and securely.
        </p>

        <button
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="cursor-pointer flex items-center justify-center w-full gap-3 px-6 py-3 rounded-lg bg-black text-white font-semibold hover:bg-gray-900 transition"
        >
          <FcGoogle className="w-5 h-5" />
          Sign in with Google
        </button>
      </div>
    </div>
  );
}
