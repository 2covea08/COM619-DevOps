import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { auth } from '@/lib/auth';
import Navigation from "./components/Navigation";
import { headers } from "next/headers";
import AuthNavigation from "./components/authnav";
import { PrefProvider } from "./components/preferences";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default async function RootLayout({ children, }: Readonly<{children: React.ReactNode}>) {
  return (
    <html 
    lang="en"
    className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
    <body>
        <Suspense fallback={<div />}>
            <AuthNavigation />
        </Suspense>
        <PrefProvider>{children}</PrefProvider>
    </body>
    </html>
  );
}
