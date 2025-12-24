"use client";

import { signIn, useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Loading from "../loading";

export default function SignInPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // If already signed in, redirect to home
  useEffect(() => {
    if (status === "authenticated") {
      // replace avoids back button going back to signin
      router.replace("/");
    }
  }, [status, router]);

  if (status === "loading" || session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <button
        onClick={() => signIn("google", { callbackUrl: "/" })}
        className="px-6 py-3 rounded bg-black text-white"
      >
        Sign in with Google
      </button>
    </div>
  );
}
