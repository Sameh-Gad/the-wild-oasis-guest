import type { Metadata } from "next";
import Button from "@/app/_components/Button";
import { signInAction } from "@/app/_lib/actions";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="w-full max-w-md rounded-lg border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        <h1 className="mb-3 text-3xl font-semibold">
          Welcome to The Wild Oasis
        </h1>
        <p className="mb-8 text-slate-300">
          Sign in to manage your guest account and reservations.
        </p>
        <form action={signInAction}>
          <Button type="submit" className="w-full py-4">
            Continue with Google
          </Button>
        </form>
      </div>
    </main>
  );
}
