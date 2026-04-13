import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EvolveSmarter.io — The Future of Business is AI",
  description:
    "AI Agents. Smart Apps. Automated Revenue. EvolveSmarter.io builds the AI-powered tools and automation systems that grow your business while you sleep.",
  keywords: [
    "AI agents",
    "smart apps",
    "business automation",
    "AI tools",
    "automated revenue",
    "EvolveSmarter",
  ],
  authors: [{ name: "EvolveSmarter" }],
  openGraph: {
    title: "EvolveSmarter.io — The Future of Business is AI",
    description:
      "AI Agents. Smart Apps. Automated Revenue. All in one ecosystem.",
    url: "https://evolvesmarter.io",
    siteName: "EvolveSmarter.io",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EvolveSmarter.io — The Future of Business is AI",
    description:
      "AI Agents. Smart Apps. Automated Revenue. All in one ecosystem.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} font-inter antialiased bg-dark-bg text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
