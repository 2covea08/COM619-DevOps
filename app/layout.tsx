import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Link from "next/link";
import { auth } from '@/lib/auth';
import Navigation from "./components/Navigation";
import { headers } from "next/headers";
import AuthNavigation from "./components/authnav";
import { PreferencesProvider } from "./components/PreferencesProvider";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const darkLightScript = `
try {
    if (localStorage.getItem("darkmode") === "active") {
      document.documentElement.classList.add("darkmode")
    }
  } catch (e) {}
`

export default async function RootLayout({ children, }: Readonly<{children: React.ReactNode}>) {
  return (
    <html 
    lang="en"
    className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    suppressHydrationWarning
    >
      <body>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: darkLightScript }}
        />
          <PreferencesProvider>
            <Suspense fallback={<div />}>
              <AuthNavigation />
            </Suspense>
            <Suspense fallback={<div />}>
              {children}
            </Suspense>
          </PreferencesProvider>
      </body>
    </html>
  );
}
