import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";

export const dynamic = 'force-dynamic';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: '%s | Tech Khoj - Best Tech Prices in Nepal',
    default: 'Tech Khoj | Compare Gadgets & Prices in Nepal',
  },
  description: "Find the latest smartphones, laptops, and gadgets in Nepal. Compare specifications, read reviews, and get the best deals on Tech Khoj.",
  keywords: ["tech nepal", "mobile price nepal", "laptop price nepal", "compare phones", "gadgets nepal"],
  openGraph: {
    title: 'Tech Khoj | Compare Gadgets in Nepal',
    description: 'Find the latest smartphones and laptops. Compare specifications and get the best deals.',
    url: 'https://www.techkhoj.com',
    siteName: 'Tech Khoj',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
