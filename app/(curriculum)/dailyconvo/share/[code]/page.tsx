'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from '../../../../ThemeProvider'

const STORAGE_KEY = 'daily-convo-progress'

interface ShareData {
  ownerName: string
  progress: Record<string, { completed: number; practiceDone: number; reflection: string | null }>
}

function b64decode(str: string) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/')
  return Buffer.from(padded, 'base64').toString()
}

function restoreProgress(data: ShareData) {
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  const merged = { ...existing, ...data.progress }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
}

export default function SharePage() {
  const { theme, toggle } = useTheme()
  const [loading, setLoading] = useState(true)
  const [decodedData, setDecodedData] = useState<ShareData | null>(null)
  const [restored, setRestored] = useState(false)

  useEffect(() => {
    const path = window.location.pathname
    const code = path.split('/share/')[1]?.split('?')[0] || ''
    const dataParam = new URLSearchParams(window.location.search).get('d')

    if (code && dataParam) {
      try {
        const shareData: ShareData = JSON.parse(b64decode(dataParam))
        setDecodedData(shareData)
        restoreProgress(shareData)
        setRestored(true)
      } catch {
        setDecodedData(null)
      }
    }
    setLoading(false)
  }, [])

  const handleContinue = () => {
    window.location.href = '/dailyconvo'
  }

  if (loading) return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <img src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'} alt="DailyConvo" style={{ width: 160, height: 'auto', objectFit: 'contain' }} />
      <p style={{ color: 'var(--text-faint)', fontSize: 12 }} className="label">Loading…</p>
    </div>
  )

  // Welcome back — progress restored from URL
  if (decodedData) return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, padding: '40px 24px' }}>

      {/* Toggle */}
      <div style={{ position: 'absolute', top: 24, right: 24 }}>
        <div className="toggle-wrap" onClick={toggle} role="switch" aria-checked={theme === 'dark'} tabIndex={0}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') toggle() }}>
          <div className={`toggle-track ${theme === 'dark' ? 'active' : ''}`}>
            <div className="toggle-thumb" />
          </div>
          <span className={`toggle-label ${theme === 'dark' ? 'active' : ''}`}>
            {theme === 'dark' ? 'Dark' : 'Light'}
          </span>
        </div>
      </div>

      {/* Logo */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <img
          src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
          alt="DailyConvo"
          style={{ width: 220, maxWidth: '70vw', height: 'auto', objectFit: 'contain' }}
        />
      </div>

      {/* Card */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        padding: '40px 48px',
        textAlign: 'center',
        maxWidth: 420,
        width: '100%',
        boxShadow: 'var(--shadow)',
      }}>
        <div style={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: 'var(--gold-light)',
          color: 'var(--gold)',
          fontSize: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
          fontWeight: 700,
        }}>
          ✓
        </div>
        <h1 className="display" style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', marginBottom: 10, fontFamily: 'var(--font-display)' }}>
          Welcome Back
        </h1>
        {decodedData.ownerName && (
          <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 8 }}>
            Hi {decodedData.ownerName}, your progress has been saved.
          </p>
        )}
        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 32, lineHeight: 1.65 }}>
          Pick up right where you left off. Your journey through the 30 days is waiting.
        </p>
        <button
          onClick={handleContinue}
          style={{
            width: '100%',
            background: 'var(--gold)',
            color: 'white',
            padding: '14px 24px',
            borderRadius: 8,
            border: 'none',
            fontSize: 15,
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            boxShadow: '0 2px 8px rgba(196,147,63,0.25)',
          }}
        >
          Continue Your Journey →
        </button>
      </div>

      <Link href="/dailyconvo" style={{ color: 'var(--text-faint)', textDecoration: 'none', fontSize: 13 }}>
        ← Back to DailyConvo
      </Link>
    </div>
  )

  // No valid URL data
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, padding: '40px 24px' }}>

      <div style={{ position: 'absolute', top: 24, right: 24 }}>
        <div className="toggle-wrap" onClick={toggle} role="switch" aria-checked={theme === 'dark'} tabIndex={0}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') toggle() }}>
          <div className={`toggle-track ${theme === 'dark' ? 'active' : ''}`}>
            <div className="toggle-thumb" />
          </div>
          <span className={`toggle-label ${theme === 'dark' ? 'active' : ''}`}>
            {theme === 'dark' ? 'Dark' : 'Light'}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <img
          src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
          alt="DailyConvo"
          style={{ width: 200, maxWidth: '65vw', height: 'auto', objectFit: 'contain' }}
        />
      </div>

      <div style={{ textAlign: 'center' }}>
        <h1 className="display" style={{ fontSize: 22, fontWeight: 700, color: 'var(--navy)', marginBottom: 10, fontFamily: 'var(--font-display)' }}>
          Continue Your Journey
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 28, lineHeight: 1.65 }}>
          Enter your DailyConvo link code to restore your saved progress.
        </p>
        <Link href="/dailyconvo" style={{ textDecoration: 'none' }}>
          <button
            style={{
              background: 'var(--gold)',
              color: 'white',
              padding: '14px 28px',
              borderRadius: 8,
              border: 'none',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              boxShadow: '0 2px 8px rgba(196,147,63,0.25)',
            }}
          >
            Begin Day 1 →
          </button>
        </Link>
      </div>

      <Link href="/dailyconvo" style={{ color: 'var(--text-faint)', textDecoration: 'none', fontSize: 13 }}>
        ← Start fresh from DailyConvo
      </Link>
    </div>
  )
}
