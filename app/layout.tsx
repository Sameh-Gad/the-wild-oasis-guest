import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import Header from "./_components/Header";
import "./globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s / The Wild Oasis",
    default: "Welcome / The Wild Oasis",
  },
  description:
    "Discover luxurious cabins nestled in the heart of nature at The Wild Oasis.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body
        className={`${josefin.className} flex min-h-screen flex-col bg-slate-950 text-slate-100`}
      >
        <Header />
        <div className="flex flex-1 flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
