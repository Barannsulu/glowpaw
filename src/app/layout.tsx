import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Unbounded } from "next/font/google";
import { product } from "@/config/product";
import "./globals.css";

const display = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", weight: ["400", "500", "600"] });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400"] });

export const metadata: Metadata = {
  title: "GlowPaw — LED Rechargeable Dog Leash",
  description: `${product.fullName}. A light-up leash for evening and early-morning walks. Available in ${product.variants.length} colors.`,
  openGraph: {
    title: "GlowPaw — Every walk, lit up.",
    description: "A rechargeable LED dog leash for walks after dark.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
