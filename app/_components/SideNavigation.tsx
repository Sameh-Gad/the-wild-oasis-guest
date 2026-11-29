"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOutAction } from "@/app/_lib/actions";

const navLinks = [
  { href: "/account", label: "Home" },
  { href: "/account/reservations", label: "Reservations" },
  { href: "/account/profile", label: "Guest profile" },
];

export default function SideNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Account navigation"
      className="border-b border-slate-900 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6"
    >
      <ul className="flex flex-col gap-2 text-lg">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center rounded-md px-5 py-3 transition-colors ${
                  isActive
                    ? "bg-slate-900 text-amber-400"
                    : "text-slate-300 hover:bg-slate-900 hover:text-amber-400"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
        <li>
          <form action={signOutAction}>
            <button
              type="submit"
              className="flex w-full items-center rounded-md px-5 py-3 text-left text-slate-300 transition-colors hover:bg-slate-900 hover:text-amber-400"
            >
              Sign out
            </button>
          </form>
        </li>
      </ul>
    </nav>
  );
}
