"use client";

import { useEffect } from "react";
import Button from "@/app/_components/Button";

type Props = {
  error: unknown;
  retry: () => void;
};

export default function Error({ error, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-7xl flex-col items-center justify-center gap-4 px-8 py-12 text-center">
      <h1 className="text-3xl font-semibold">Something went wrong!</h1>
      <p className="max-w-xl text-slate-300" role="alert">
        We couldn&apos;t complete your request. Please try again in a moment.
      </p>
      <Button onClick={retry} type="button">
        Try again
      </Button>
    </main>
  );
}
