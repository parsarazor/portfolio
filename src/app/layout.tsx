import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Vazirmatn } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — Go Backend Engineer`,
  description: `${profile.role}. ${profile.tagline}. ${profile.location}.`,
  authors: [{ name: profile.name, url: "https://github.com/parsarazor" }],
  openGraph: {
    title: profile.name,
    description: `${profile.role}. ${profile.tagline}.`,
    type: "profile",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} ${vazirmatn.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
