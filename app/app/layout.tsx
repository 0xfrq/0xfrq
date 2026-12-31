import type { Metadata } from "next";
import localFont from "next/font/local";
import SiteNav from "./components/SiteNav";
import CursorTrail from "./components/CursorTrail";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: { default: "Fariq · Developer", template: "%s · Fariq" },
  description: "Fariq is a Computer Science undergraduate and developer from Indonesia working on systems, AI, and developer tools.",
  twitter: { creator: "@0xfrqq" },
  appleWebApp: { capable: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <SiteNav />
        {children}
        <CursorTrail />
      </body>
    </html>
  );
}
