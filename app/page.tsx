import Image from "next/image";
import Button from "@/app/_components/Button";
import bg from "@/public/bg.png";

export default function Home() {
  return (
    <main className="relative isolate flex flex-1 flex-col items-center justify-center overflow-hidden bg-slate-950 px-8 py-24 text-center">
      <Image
        src={bg}
        alt="Mountains and forests with two cabins"
        fill
        sizes="100vw"
        placeholder="blur"
        className="object-cover object-top brightness-50"
      />

      <div className="relative z-10">
        <h1 className="mb-10 text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          Welcome to paradise.
        </h1>
        <Button href="/cabins" size="lg">
          Explore luxury cabins
        </Button>
      </div>
    </main>
  );
}
