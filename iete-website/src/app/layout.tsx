import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AdvancedNavbar } from "@/components/layout/AdvancedNavbar";
import { Footer } from "@/components/layout/Footer";
import { IETEPageLoader } from "@/components/ui/iete-page-loader";
import { CursorGlow } from "@/components/ui/cursor-glow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IETE-ISF DJSCE | Electronics & Telecommunication Engineering",
  description: "The Institution of Electronics and Telecommunication Engineers Students' Forum at Dwarkadas J. Sanghvi College of Engineering, Mumbai. Advancing electronics and telecommunication through innovation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Cursor Glow */}
        <CursorGlow />

        {/* Page Loader */}
        <IETEPageLoader />
        
        {/* Navbar - On top */}
        <AdvancedNavbar />
        
        {/* Main content */}
        {children}
        
        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
