// Curriculum routes have their own sticky nav (in each page)
// Root layout provides ThemeProvider and global styles — no duplication needed
export default function CurriculumLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
