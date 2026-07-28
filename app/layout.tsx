import type { Metadata } from "next"
import "./globals.css"
import ThemeProvider from "./ThemeProvider"
import Nav from "./components/Nav"

export const metadata: Metadata = {
  title: "DailyConvo — Executive Communication Skills Coaching",
  description: "A 30-day daily programme for clearer, more confident communication. Built for professionals who want to lead with clarity.",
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
        {/* Inline script to prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('daily-convo-theme');var p=window.matchMedia('(prefers-color-scheme: dark)').matches;var m=t||(p?'dark':'light');if(m==='dark')document.documentElement.classList.add('dark')})()`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <Nav />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
