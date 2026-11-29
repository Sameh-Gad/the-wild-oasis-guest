import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="z-10 flex shrink-0 items-center gap-2 sm:gap-4">
      <Image
        alt=""
        height={44}
        loading="eager"
        src="/logo.png"
        width={44}
        className="size-10 object-contain sm:size-11"
      />
      <span className="whitespace-nowrap text-[11px] font-semibold tracking-[0.18em] text-[var(--color-forest)] sm:text-xs">
        THE WILD OASIS
      </span>
    </Link>
  );
}
