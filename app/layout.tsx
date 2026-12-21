import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-heading",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://the-wild-oasis-guest-five.vercel.app"),
  title: {
    template: "%s / The Wild Oasis",
    default: "The Wild Oasis | A quieter kind of luxury",
  },
  description:
    "Thoughtfully designed cabins, surrounded by nature. A slower pace, a deeper breath, and a stay worth remembering.",
  openGraph: {
    type: "website",
    siteName: "The Wild Oasis",
    title: "The Wild Oasis | A quieter kind of luxury",
    description:
      "Thoughtfully designed cabins, surrounded by nature. A slower pace, a deeper breath, and a stay worth remembering.",
    url: "/",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Wild Oasis cabin detail page: a timber cabin by the water with the booking availability calendar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wild Oasis | A quieter kind of luxury",
    description:
      "Thoughtfully designed cabins, surrounded by nature. A slower pace, a deeper breath, and a stay worth remembering.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body
        className={`${cormorant.variable} ${manrope.variable} flex min-h-screen flex-col bg-[var(--color-ivory)] font-sans text-[var(--color-ink)] antialiased`}
      >
        <p className="bg-amber-100 px-4 py-2 text-center text-sm font-medium text-amber-900" role="note">
          Demo project — please do not enter real personal data or a real national ID.
        </p>
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
