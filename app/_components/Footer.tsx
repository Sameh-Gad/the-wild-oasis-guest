import Link from "next/link";
import Logo from "@/app/_components/Logo";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/cabins", label: "Cabins" },
  { href: "/about", label: "About" },
  { href: "/account", label: "Guest area" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--color-ivory)] px-5 pb-8 pt-12 sm:px-10 sm:pt-16 lg:px-16">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-8 border-b border-[var(--color-forest)]/15 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-[var(--color-stone)] sm:gap-x-8">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors duration-200 hover:text-[var(--color-forest)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="pt-5 text-[10px] tracking-wide text-[var(--color-stone)]">A quieter kind of luxury.</p>
      </div>
    </footer>
  );
}
