import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ivory text-espresso antialiased">
        {children}
      </body>
    </html>
  );
}
