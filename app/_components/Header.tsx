import Logo from "./Logo";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="relative z-20 border-b border-[var(--color-forest)]/10 bg-[var(--color-ivory)] px-5 py-4 sm:px-8 lg:px-16">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <Logo />
        <Navigation />
      </div>
    </header>
  );
}
