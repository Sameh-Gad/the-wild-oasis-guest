import Link from "next/link";

export default function CabinNotFound() {
  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-7xl flex-col items-center justify-center gap-4 px-8 py-12 text-center">
      <h1 className="text-3xl font-semibold">
        This cabin could not be found :(
      </h1>
      <Link
        className="font-semibold text-amber-400 transition-colors hover:text-amber-300"
        href="/cabins"
      >
        Back to all cabins
      </Link>
    </main>
  );
}
