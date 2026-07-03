import type { Metadata } from "next";
import { Poppins, Open_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import NoiseOverlay from "@/components/ui/NoiseOverlay";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raghavendra BPO Solution | Information Services & Business Process Outsourcing",
  description:
    "Leading provider of BPO solutions, skilled workforce, facility management, and industrial support. UDYAM registered, 100% compliant, reliable, and efficient.",
  icons: {
    icon: [
      { url: "/logo.svg", href: "/logo.svg" },
    ],
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

import PageTransition from "@/components/layout/PageTransition";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${openSans.variable} ${jetbrainsMono.variable} antialiased bg-background text-text font-sans selection:bg-primary selection:text-white overflow-x-hidden`}
      >
        {/* Global Texture & Depth */}
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/8 rounded-full blur-[100px]"></div>
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-primary/4 rounded-full blur-[80px]"></div>
        </div>
        <NoiseOverlay />

        <SmoothScroll />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
