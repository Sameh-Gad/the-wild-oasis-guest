import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { auth } from "@/app/_lib/auth";
import type { ReactNode } from "react";

type NavLinkProps = {
  children: ReactNode;
  href: string;
};

function NavLink({ children, href }: NavLinkProps) {
  return (
    <Link
      href={href}
      className="transition-colors hover:text-amber-400"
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
      className="flex items-center gap-2 transition-colors hover:text-amber-400"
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
      <ul className="flex items-center gap-3 text-sm sm:gap-6 sm:text-base lg:gap-10 lg:text-xl">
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
      </ul>
    </nav>
  );
}
