import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevResume AI — Turn Your GitHub Into a Job-Winning Resume",
  description:
    "AI-powered resume generator that analyzes your GitHub profile, LinkedIn, and X to create an ATS-optimized resume in seconds. Built overnight, deployed instantly.",
  keywords: ["resume", "AI", "GitHub", "ATS", "career", "developer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#050510] text-[#e8e8f0]`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
