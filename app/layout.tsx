import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "NK Sethia & Sons — Tezpur's House of Fabric",
  description:
    "Since 1985, Tezpur's most trusted clothing house. Curated Men's, Women's, Kids', Baby, Winter and Uniform collections — inside Jain Market, Mahabhairab.",
  keywords: [
    "NK Sethia and Sons",
    "Tezpur clothing wholesaler",
    "Assam fabric store",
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
  themeColor: "#FBF8F2",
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
      <body className="font-sans bg-cream-50 text-ink-900 antialiased">
        {children}
      </body>
    </html>
  );
}
