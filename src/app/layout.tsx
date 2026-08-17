import type { Metadata } from "next";
import { Space_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HH Goa 2026 - Identity Generator",
  description: "Generate your official Hacker House Goa 2026 PFP Frame or Builder ID Card with interactive controls.",
  keywords: ["Hacker House Goa", "Identity Generator", "Solana", "AI", "Crypto", "PFP Frame", "Builder ID"],
  authors: [{ name: "Hacker House Goa Team" }],
  openGraph: {
    title: "HH Goa 2026 - Identity Generator",
    description: "Generate your official Hacker House Goa 2026 PFP Frame or Builder ID Card.",
    siteName: "Hacker House Goa 2026",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@247pmstudio",
    title: "HH Goa 2026 - Identity Generator",
    description: "Generate your official Hacker House Goa 2026 PFP Frame or Builder ID Card.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0B5C36",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceMono.variable} ${playfair.variable} antialiased min-h-screen flex flex-col`}
        style={{ backgroundColor: "#0B5C36", color: "#FDF8E4" }}
      >
        {children}
      </body>
    </html>
  );
}
