'use client'
import { useState, useEffect, FormEvent } from 'react'
import Link from 'next/link'
import { useTheme } from '../../ThemeProvider'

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
  const [inputCode, setInputCode] = useState('')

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
    window.location.href = '/'
  }

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5" style={{background:'var(--cream)'}}>
      <img src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'} alt="DailyConvo" style={{width:160, height:'auto', objectFit:'contain'}} />
      <p style={{color:'var(--text-faint)',fontSize:12}} className="label">Loading…</p>
    </div>
  )

  // Welcome back — progress restored from URL
  if (decodedData) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{background:'var(--cream)', position:'relative'}}>
      {/* Toggle */}
      <div style={{position:'absolute', top:24, right:24}}>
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

      <div className="text-center" style={{padding:'0 24px'}}>
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
            alt="DailyConvo"
            style={{width:220, maxWidth:'70vw', height:'auto', objectFit:'contain'}}
          />
        </div>

        {/* Welcome card */}
        <div className="card" style={{padding:'40px 48px', textAlign:'center', maxWidth:420, margin:'0 auto'}}>
          <div
            className="badge mx-auto mb-5"
            style={{background:'var(--gold-light)',color:'var(--gold)',width:60,height:60,fontSize:24}}
          >
            ✓
          </div>
          <p className="display text-2xl font-bold mb-2">Welcome Back</p>
          {decodedData.ownerName && (
            <p style={{color:'var(--text-muted)',fontSize:14,marginBottom:8}}>
              Hi {decodedData.ownerName}, your progress has been saved.
            </p>
          )}
          <p style={{color:'var(--text-muted)',fontSize:13,marginBottom:32,lineHeight:1.6}}>
            Pick up right where you left off. Your journey through the 30 days is waiting.
          </p>
          <button
            className="btn-gold"
            style={{width:'100%', fontSize:15, padding:'15px 26px'}}
            onClick={handleContinue}
          >
            Continue Your Journey →
          </button>
        </div>
      </div>

      <Link href="/" className="label" style={{color:'var(--text-faint)',textDecoration:'none',marginTop:8}}>
        ← Back to DailyConvo
      </Link>
    </div>
  )

  // No valid URL data — show code entry form
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{background:'var(--cream)', position:'relative'}}>
      {/* Toggle */}
      <div style={{position:'absolute', top:24, right:24}}>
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

      <div className="text-center" style={{padding:'0 24px'}}>
        <div className="flex justify-center mb-6">
          <img
            src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
            alt="DailyConvo"
            style={{width:200, maxWidth:'65vw', height:'auto', objectFit:'contain'}}
          />
        </div>
        <p className="display text-2xl font-bold mb-2">Continue Your Journey</p>
        <p style={{color:'var(--text-muted)',fontSize:13,marginBottom:28,lineHeight:1.6}}>
          Enter your DailyConvo link code to restore your saved progress.
        </p>
        <form onSubmit={handleContinue} className="flex gap-2 justify-center">
          <input
            type="text"
            value={inputCode}
            onChange={e => setInputCode(e.target.value.toUpperCase())}
            placeholder="ABCD12"
            maxLength={6}
            className="w-28 px-4 py-3 text-center"
            style={{
              border:'1.5px solid var(--border)',
              borderRadius:'var(--radius-sm)',
              fontSize:18,
              fontFamily:'var(--font-display)',
              letterSpacing:'0.2em',
              fontWeight:700,
              outline:'none',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
            required
          />
          <button type="submit" className="btn-primary">Restore</button>
        </form>
      </div>

      <Link href="/" className="label" style={{color:'var(--text-faint)',textDecoration:'none'}}>
        ← Start fresh from DailyConvo
      </Link>
    </div>
  )
}
