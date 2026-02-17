import type { Metadata } from "next";
import {
  Inter,
  DM_Serif_Display,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReadMe Widgets — Beautiful GitHub READMEs in Seconds",
  description:
    "Build, customize, and copy stunning widgets for your GitHub profile — no coding required.",
  keywords: [
    "GitHub",
    "README",
    "widgets",
    "profile",
    "developer tools",
    "badges",
    "developer portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${dmSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {/* Layered backgrounds */}
        <div className="mesh-bg" />
        <div className="dot-grid" />
        <div className="noise-overlay" />

        <Navbar />
        <main className="min-h-screen relative z-10">{children}</main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0c0c12",
              color: "#e2e8f0",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "12px",
            },
          }}
        />
      </body>
    </html>
  );
}
