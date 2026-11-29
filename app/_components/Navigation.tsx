import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { auth } from "@/app/_lib/auth";
import type { ReactNode } from "react";
import Button from "@/app/_components/Button";

type NavLinkProps = {
  children: ReactNode;
  href: string;
};

function NavLink({ children, href }: NavLinkProps) {
  return (
    <Link
      href={href}
      className="transition-colors duration-200 hover:text-[var(--color-olive)] focus-visible:text-[var(--color-forest)]"
    >
      {children}
    </Link>
  );
};

async function GuestAreaLink() {
  await connection();
  const session = await auth();
  const user = session?.user;

  if (!user) {
    return <NavLink href="/account">Guest area</NavLink>;
  }

  const firstName = user.name?.trim().split(/\s+/)[0] || "Guest area";

  return (
    <Link
      href="/account"
      className="flex items-center gap-2 transition-colors duration-200 hover:text-[var(--color-olive)]"
    >
      {user.image && (
        <Image
          src={user.image}
          alt=""
          width={32}
          height={32}
          referrerPolicy="no-referrer"
          className="h-8 w-8 rounded-full object-cover"
        />
      )}
      <span>{firstName}</span>
    </Link>
  );
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/cabins", label: "Cabins" },
  { href: "/about", label: "About" },
];

export default function Navigation() {
  return (
    <nav>
      <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-xs sm:justify-end sm:gap-x-6 sm:text-sm lg:gap-x-8">
        {navLinks.map((link) => (
          <li key={link.href}>
            <NavLink href={link.href}>{link.label}</NavLink>
          </li>
        ))}
        <li>
          <Suspense fallback={<NavLink href="/account">Guest area</NavLink>}>
            <GuestAreaLink />
          </Suspense>
        </li>
        <li className="w-full sm:w-auto">
          <Button href="/cabins" className="w-full whitespace-nowrap px-4 py-2 text-xs sm:w-auto">
            Explore cabins
          </Button>
        </li>
      </ul>
    </nav>
  );
}
