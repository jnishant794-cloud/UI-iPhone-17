import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "iPhone 17 Pro Max | Beyond Intelligence",
  description:
    "Experience the future of mobile technology. iPhone 17 Pro Max — titanium design, A19 Fusion chip, AI-powered intelligence.",
  keywords: ["iPhone", "Pro Max", "luxury", "technology", "showcase"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <SmoothScroll>
          <div className="noise-overlay" aria-hidden />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
