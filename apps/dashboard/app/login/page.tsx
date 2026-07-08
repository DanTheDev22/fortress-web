import type { Metadata } from "next";
import { LoginCard } from "@/app/components/auth/login-card";

export const metadata: Metadata = {
  title: "Login | Fortress Dashboard",
  description: "Sign in to access the Fortress dashboard.",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-[-16rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-zinc-100/8 blur-3xl" />
        <div className="absolute bottom-[-14rem] left-[-8rem] h-[24rem] w-[24rem] rounded-full bg-zinc-500/10 blur-3xl" />
        <div className="absolute right-[-8rem] top-24 h-[20rem] w-[20rem] rounded-full bg-zinc-300/10 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-xl">
        <LoginCard />

        <footer className="mt-6 text-center text-xs text-zinc-500">
          © Fortress Systems. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
