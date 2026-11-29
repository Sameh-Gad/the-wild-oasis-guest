import aboutOne from "@/public/about-1.jpg";
import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/app/_components/Button";
import { getCabinCount } from "../_lib/data-service";

export const metadata: Metadata = {
  title: "About",
};

export default async function Page() {
  const cabinCount = await getCabinCount();

  return (
    <main className="mx-auto w-full max-w-7xl px-8 py-12">
      <div className="grid grid-cols-1 gap-x-24 gap-y-32 text-lg items-center lg:grid-cols-5">
        <div className="lg:col-span-3">
          <h1 className="text-4xl font-semibold mb-6">
            Welcome to The Wild Oasis
          </h1>
          <p className="mb-4">
            Discover the serene beauty of nature surrounded by luxurious cabins
            designed for comfort and relaxation.
          </p>
          <p className="mb-4">
            Experience the perfect escape where modern elegance meets the
            tranquility of the wilderness.
          </p>
          <p className="mb-4">
            Choose from {cabinCount} luxurious cabins for your next getaway.
          </p>
        </div>
        <div className="lg:col-span-2">
          <Image
            src={aboutOne}
            alt="A cozy cabin surrounded by a snowy forest"
            placeholder="blur"
            quality={80}
            className="w-full rounded-md object-cover"
          />
        </div>

        <div className="relative aspect-square lg:col-span-2">
          <Image
            alt="Family that manages The Wild Oasis"
            className="object-cover"
            fill
            sizes="(min-width: 80rem) 27rem, (min-width: 64rem) 32vw, calc(100vw - 4rem)"
            src="/about-2.jpg"
          />
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-3xl font-semibold mb-4">
            Managed by our family since 1962
          </h2>
          <p className="mb-4">
            For over six decades, our family has welcomed guests with warm
            hospitality and a passion for nature.
          </p>
          <p className="mb-6">
            From generation to generation, we continue to preserve the charm and
            comfort of our mountain retreat.
          </p>
          <Button href="/cabins" size="lg">
            Explore our luxury cabins
          </Button>
        </div>
      </div>
    </main>
  );
}
