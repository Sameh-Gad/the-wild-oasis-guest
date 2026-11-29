import SideNavigation from "@/app/_components/SideNavigation";
import type { ReactNode } from "react";

export default function AccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-8 px-4 py-8 sm:px-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12 lg:py-12">
      <SideNavigation />

      <main className="min-w-0 py-1">{children}</main>
    </div>
  );
}
