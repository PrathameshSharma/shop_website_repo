import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Paresh General Store | Imitation & Bridal Jewellery on Rent in Kapada Line, Wardha",
  description:
    "Discover designer imitation jewellery, Kundan & AD bridal sets on rent and purchase, Maharashtrian Thushi, oxidised boho pieces, and anti-tarnish daily wear at Paresh General Store, Kapada Line, Wardha.",
  keywords: [
    "Paresh General Store Wardha",
    "Imitation Jewellery Wardha",
    "Bridal Jewellery on Rent Wardha",
    "Kapada Line Wardha Jewellery",
    "Kundan Jewellery Rent Wardha",
    "Artificial Jewellery Wardha",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-ivory text-espresso antialiased">
        {children}
      </body>
    </html>
  );
}
