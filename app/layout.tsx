import type { Metadata } from "next"
import "./globals.css"
import ThemeProvider from "./ThemeProvider"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dailyconvo.com"
const TITLE = "DailyConvo — Executive Communication Skills Coaching"
const DESCRIPTION =
  "A 30-day daily programme for clearer, more confident communication. Built for professionals who want to lead with clarity."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "DailyConvo",
  keywords: [
    "executive coaching",
    "communication skills",
    "active listening",
    "leadership",
    "professional development",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "DailyConvo",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DailyConvo — Executive Communication Skills",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('daily-convo-theme');var p=window.matchMedia('(prefers-color-scheme: dark)').matches;var m=t||(p?'dark':'light');if(m==='dark')document.documentElement.classList.add('dark')})()`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
