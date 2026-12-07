import type React from "react"
import type { Metadata } from "next"
import { Geist, Manrope } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Adgro Hair Coimbatore",
  description:
    "Get Your Hair Back – 98% Proven Results! Book a free Hair Analysis Today Scientifically proven hair regrowth treatments trusted by 10,000+ happy clients",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/download.png", sizes: "16x16", type: "image/png" },
      { url: "/download.png", sizes: "32x32", type: "image/png" },
      { url: "/download.png", sizes: "48x48", type: "image/png" },
      { url: "/download.png", sizes: "192x192", type: "image/png" },
      { url: "/download.png", sizes: "512x512", type: "image/png" }, 
    ],
    apple: [
      { url: "/download.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/download.png",
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${manrope.variable} antialiased`}>
      <head>
        {/* Google Tag - AW-17784202842 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17784202842"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-aw-17784202842" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17784202842');
          `}
        </Script>

        {/* Google Tag - AW-11397537915 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-11397537915"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-aw-11397537915" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-11397537915');
          `}
        </Script>

        {/* Third Google Tag - Additional AW-11397537915 (from HTML snippet) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-11397537915"
          strategy="afterInteractive"
        />
        <Script id="google-tag-aw-11397537915" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-11397537915');
          `}
        </Script>
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}