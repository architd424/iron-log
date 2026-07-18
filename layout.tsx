import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Iron Log — Workout Tracker",
  description: "Track weight, reps, sets, and gym check-in streaks.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#14161C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-body bg-ink text-chalk min-h-screen`}
      >
        <div className="mx-auto max-w-md min-h-screen flex flex-col">
          <main className="flex-1 pb-24 px-4 pt-6">{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
