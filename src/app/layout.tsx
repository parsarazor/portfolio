import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import { ScrollIndicator } from "@/components/scroll-indicator";
import { CursorTrail } from "@/components/cursor-trail";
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
  title: "Parsa Mohammadi",
  description: `${profile.role}. ${profile.location}.`,
  authors: [{ name: profile.name, url: "https://github.com/parsarazor" }],
  openGraph: {
    title: profile.name,
    description: `${profile.role}.`,
    type: "profile",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <ScrollIndicator />
        <CursorTrail />
      </body>
    </html>
  );
}
