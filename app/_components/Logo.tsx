import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="z-10 flex shrink-0 items-center gap-2 sm:gap-4">
      <Image
        alt="The Wild Oasis logo"
        height={60}
        loading="eager"
        src="/logo.png"
        width={60}
        className="size-12 sm:size-[60px]"
      />
      <span className="whitespace-nowrap text-base font-semibold text-slate-100 sm:text-xl">
        The Wild Oasis
      </span>
    </Link>
  );
}
