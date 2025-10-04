import type React from "react"
import type { Metadata } from "next"
import { DM_Sans, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "EatzHub - Restaurants Keep 100%",
    template: "%s | EatzHub",
  },
  description:
    "The food delivery platform where restaurants keep 100% of order value. Order from your favorite local restaurants with zero commission fees.",
  keywords: ["food delivery", "restaurants", "zero commission", "local food", "takeout", "delivery"],
  authors: [{ name: "EatzHub Team" }],
  creator: "EatzHub",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://eatzhub.com",
    siteName: "EatzHub",
    title: "EatzHub - Restaurants Keep 100%",
    description: "The food delivery platform where restaurants keep 100% of order value.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "EatzHub - Zero Commission Food Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EatzHub - Restaurants Keep 100%",
    description: "The food delivery platform where restaurants keep 100% of order value.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
