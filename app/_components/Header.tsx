import Logo from "./Logo";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="z-10 border-b border-slate-900 px-4 py-5 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <Logo />
        <Navigation />
      </div>
    </header>
  );
}
