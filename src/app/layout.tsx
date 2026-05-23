import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

const neueHaas = localFont({
  src: "../../public/fonts/NeueHaasDisplayBold.ttf",
  variable: "--font-neue-haas",
  weight: "700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CreaMinia — Miniatures YouTube",
  description:
    "Service de création de miniatures YouTube pensées pour le clic. Premium, livré en 48h.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${neueHaas.variable}`}>
      <body>
        <AnimatedBackground />
        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
      </body>
    </html>
  );
}
