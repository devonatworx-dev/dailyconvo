// Curriculum section layout — ThemeProvider only, no global Nav
// (Curriculum pages have their own sticky nav)
import "../globals.css"
import ThemeProvider from "../ThemeProvider"

export default function DailyConvoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ThemeProvider>{children}</ThemeProvider>
}
