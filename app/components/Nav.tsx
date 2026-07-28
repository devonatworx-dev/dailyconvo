'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useTheme } from '../ThemeProvider'

const COURSES = [
  { name: 'Communication', slug: 'dailyconvo', desc: '30-day programme', color: '#1a4899' },
  { name: 'Coming Soon', slug: '', desc: 'Q3 2026', color: '#888' },
  { name: 'Coming Soon', slug: '', desc: 'Q4 2026', color: '#888' },
]

export default function Nav() {
  const { theme, toggle } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        padding: '0 32px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
            alt="DailyConvo"
            style={{ height: 36, width: 'auto', objectFit: 'contain' }}
          />
        </Link>

        {/* Desktop nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-nav">
          <Link href="/courses" style={{
            textDecoration: 'none',
            color: 'var(--text-muted)',
            fontSize: 14,
            fontWeight: 500,
            fontFamily: 'var(--font-body)',
          }}>
            Courses
          </Link>
          <Link href="/dailyconvo" style={{
            textDecoration: 'none',
            color: 'var(--text-muted)',
            fontSize: 14,
            fontWeight: 500,
            fontFamily: 'var(--font-body)',
          }}>
            DailyConvo
          </Link>
          <Link href="/#about" style={{
            textDecoration: 'none',
            color: 'var(--text-muted)',
            fontSize: 14,
            fontWeight: 500,
            fontFamily: 'var(--font-body)',
          }}>
            About
          </Link>
        </div>

        {/* Right: CTA + theme toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link href="/dailyconvo" style={{ textDecoration: 'none' }}>
            <button className="btn-gold" style={{ padding: '9px 20px', fontSize: 13 }}>
              Start Free
            </button>
          </Link>
          <div className="toggle-wrap" onClick={toggle} role="switch" aria-checked={theme === 'dark'} tabIndex={0}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') toggle() }}>
            <div className={`toggle-track ${theme === 'dark' ? 'active' : ''}`}>
              <div className="toggle-thumb" />
            </div>
            <span className={`toggle-label ${theme === 'dark' ? 'active' : ''}`} style={{ fontSize: 11 }}>
              {theme === 'dark' ? 'Dark' : 'Light'}
            </span>
          </div>

          {/* Mobile hamburger */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(v => !v)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 6,
              display: 'none',
              color: 'var(--text)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {menuOpen ? (
                <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          borderTop: '1px solid var(--border)',
          background: 'var(--surface)',
          padding: '16px 32px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}>
          <Link href="/courses" onClick={() => setMenuOpen(false)} style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: 15, fontWeight: 500 }}>Courses</Link>
          <Link href="/dailyconvo" onClick={() => setMenuOpen(false)} style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: 15, fontWeight: 500 }}>DailyConvo</Link>
          <Link href="/#about" onClick={() => setMenuOpen(false)} style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: 15, fontWeight: 500 }}>About</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
