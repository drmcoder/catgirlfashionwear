import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CatGirl Fashion Wear | Trendy Cat-Inspired Fashion",
  description: "Discover unique cat-inspired fashion wear. Trendy, cute, and comfortable clothing for the modern cat lover. Shop our exclusive collection now!",
  keywords: "cat fashion, kawaii clothing, cat lover fashion, trendy cat wear, cute fashion, anime style",
  openGraph: {
    title: "CatGirl Fashion Wear",
    description: "Trendy cat-inspired fashion for the modern cat lover",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
