import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NK Sethia & Sons — Tezpur's Trusted House of Fabric & Apparel",
  description:
    "A legacy clothing wholesaler in Tezpur, Assam offering Men's, Women's, Kids', Baby, Winter Collection and Uniforms — with curated quality and unmatched value.",
  keywords: [
    "NK Sethia and Sons",
    "Tezpur clothing wholesaler",
    "Assam clothing store",
    "Jain Market Tezpur",
    "winter collection Tezpur",
    "uniform supplier Assam",
  ],
  openGraph: {
    title: "NK Sethia & Sons — Tezpur",
    description:
      "Tezpur's trusted clothing house. Men's, Women's, Kids', Baby, Winter and Uniforms.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0E1A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
