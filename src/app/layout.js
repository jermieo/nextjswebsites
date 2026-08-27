import { Barlow_Condensed, Figtree } from "next/font/google";
import { getBaseUrl } from "@/lib/config";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-body-next",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-next",
});

export const metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: "RexCab — City & Outstation Cab Services",
  description:
    "Book reliable airport transfers, city rides, and outstation trips with RexCab.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
