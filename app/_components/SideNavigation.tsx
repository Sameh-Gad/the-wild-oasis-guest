"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOutAction } from "@/app/_lib/actions";

const navLinks = [
  { href: "/account", label: "Guest welcome" },
  { href: "/account/reservations", label: "My reservations" },
  { href: "/account/profile", label: "My profile" },
];

export default function SideNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Account navigation"
      className="self-start border-b border-[var(--color-sand)] pb-5 lg:sticky lg:top-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-7"
    >
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive)]">
        Guest area
      </p>
      <ul className="flex flex-col gap-1 text-sm">
        {navLinks.map((link) => {
          const isActive = pathname === link.href || (link.href !== "/account" && pathname.startsWith(`${link.href}/`));

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-12 items-center rounded-[6px] px-4 py-3 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-terracotta)] ${
                  isActive
                    ? "bg-[var(--color-forest)] text-white"
                    : "text-[var(--color-ink)]/75 hover:bg-white hover:text-[var(--color-forest)]"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
        <li className="mt-2 border-t border-[var(--color-sand)] pt-2">
          <form action={signOutAction}>
            <button
              type="submit"
              className="flex min-h-12 w-full items-center rounded-[6px] px-4 py-3 text-left text-sm font-medium text-[var(--color-ink)]/75 transition-colors hover:bg-white hover:text-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-terracotta)]"
            >
              Sign out
            </button>
          </form>
        </li>
      </ul>
    </nav>
  );
}
