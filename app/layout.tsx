import type React from "react"
import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Orbitron, Inter } from "next/font/google"
import { Suspense } from "react"

import "./globals.css"

import { ThemeProvider } from "@/components/providers/theme-provider"
import { SmoothScroll } from "@/components/providers/smooth-scroll"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { ScrollProgress } from "@/components/layout/scroll-progress"
import { CursorGlow } from "@/components/shared/cursor-glow"

const display = Orbitron({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

const siteUrl = "https://omnitrix-archive.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Omnitrix Archive — The Complete Ben 10 Universe",
    template: "%s | Omnitrix Archive",
  },
  description:
    "An interactive archive of the Ben 10 universe: every alien transformation, Omnitrix model, series, character and timeline event in one cinematic database.",
  keywords: ["Ben 10", "Omnitrix", "aliens", "Plumbers", "Ultimate Alien", "Omniverse", "archive", "database"],
  generator: "v0.app",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Omnitrix Archive — The Complete Ben 10 Universe",
    description:
      "Every alien, every watch, every timeline event. Explore the Ben 10 multiverse in a cinematic interactive archive.",
    siteName: "Omnitrix Archive",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omnitrix Archive — The Complete Ben 10 Universe",
    description: "Every alien, every watch, every timeline event from the Ben 10 multiverse.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f4f7" },
    { media: "(prefers-color-scheme: dark)", color: "#05070a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} bg-background`}>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <SmoothScroll>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
            >
              Skip to content
            </a>
            <ScrollProgress />
            <CursorGlow />
            <Suspense fallback={null}>
              <SiteHeader />
            </Suspense>
            <main id="main" className="relative">
              {children}
            </main>
            <SiteFooter />
          </SmoothScroll>
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
