import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QuickBrief - UK Compliance Automation & AI Regulatory Briefings",
  description: "AI-powered regulatory summaries for UK FinTechs. Master the FCA Handbook with UK Compliance Automation and AI Regulatory Briefings. Stay compliant in seconds.",
  keywords: ["UK Compliance Automation", "AI Regulatory Briefings", "FCA Handbook", "Fintech Compliance", "Regulatory Intelligence"],
};

import { PostHogProvider } from "@/providers/PostHogProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased font-sans`}
      >
        <PostHogProvider>
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}
