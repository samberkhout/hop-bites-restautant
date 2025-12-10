import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Hop & Bites - High-End BBQ & Craft Beer",
  description: "Experience the perfect blend of slow-cooked BBQ and fast service at Hop & Bites. Located in Drenthe, Netherlands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${inter.variable} font-sans antialiased bg-zinc-50`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
