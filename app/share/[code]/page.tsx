'use client'
import { useState, useEffect, FormEvent } from 'react'
import Link from 'next/link'
import { useTheme } from '../../ThemeProvider'

interface ShareData {
  ownerName: string
  code: string
  completedDays: number[]
  totalLessons: number
  reflections: Record<string, string>
}

export default function SharePage() {
  const { theme, toggle } = useTheme()
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<ShareData | null>(null)
  const [error, setError] = useState('')
  const [inputCode, setInputCode] = useState('')

  useEffect(() => {
    const path = window.location.pathname
    const code = path.split('/share/')[1]?.split('?')[0] || ''
    const dataParam = new URLSearchParams(window.location.search).get('d')

    if (code && dataParam) {
      fetchShare(code, dataParam)
    } else if (code) {
      // Legacy: try fetching by code alone (server lookup)
      fetchShare(code, null)
    } else {
      setLoading(false)
    }
  }, [])

  const fetchShare = async (code: string, dataParam: string | null) => {
    setLoading(true)
    setError('')
    try {
      let url = `/api/share?code=${encodeURIComponent(code)}`
      if (dataParam) url += `&data=${encodeURIComponent(dataParam)}`
      const res = await fetch(url)
      const d = await res.json()
      if (d.success) setData(d.data)
      else setError(d.error || 'Code not found')
    } finally {
      setLoading(false)
    }
  }

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault()
    if (!inputCode.trim()) return
    fetchShare(inputCode.trim().toUpperCase(), null)
  }

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5" style={{background:'var(--cream)'}}>
      <img src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'} alt="DailyConvo" style={{width:160, height:'auto', objectFit:'contain'}} />
      <p style={{color:'var(--text-faint)',fontSize:12}} className="label">Loading…</p>
    </div>
  )

  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5" style={{background:'var(--cream)'}}>
      <div className="card" style={{padding:'40px 48px', textAlign:'center', position:'relative'}}>
        {/* Theme toggle */}
        <div className="toggle-wrap" onClick={toggle} role="switch" aria-checked={theme === 'dark'} tabIndex={0}
          style={{position:'absolute', top:16, right:16}}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') toggle() }}>
          <div className={`toggle-track ${theme === 'dark' ? 'active' : ''}`}>
            <div className="toggle-thumb" />
          </div>
          <span className={`toggle-label ${theme === 'dark' ? 'active' : ''}`}>
            {theme === 'dark' ? 'Dark' : 'Light'}
          </span>
        </div>
        <div className="badge mx-auto mb-4" style={{background:'var(--gold-light)',color:'var(--gold)',width:52,height:52,fontSize:20}}>↗</div>
        <p className="display text-xl font-bold mb-2" style={{color:'var(--navy)'}}>Code Not Found</p>
        <p style={{color:'var(--text-muted)',fontSize:13,marginBottom:24}}>
          This share code doesn&apos;t exist or may have expired.
        </p>
        <Link href="/" style={{color:'var(--gold)',fontSize:13,textDecoration:'none',fontWeight:600}}>← Return to DailyConvo</Link>
      </div>
    </div>
  )

  if (!data) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{background:'var(--cream)', position:'relative'}}>
      {/* Theme toggle */}
      <div className="toggle-wrap" onClick={toggle} role="switch" aria-checked={theme === 'dark'} tabIndex={0}
        style={{position:'absolute', top:24, right:24}}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') toggle() }}>
        <div className={`toggle-track ${theme === 'dark' ? 'active' : ''}`}>
          <div className="toggle-thumb" />
        </div>
        <span className={`toggle-label ${theme === 'dark' ? 'active' : ''}`}>
          {theme === 'dark' ? 'Dark' : 'Light'}
        </span>
      </div>
      <div className="text-center">
        <div className="badge mx-auto mb-5" style={{background:'var(--gold-light)',color:'var(--gold)',width:56,height:56,fontSize:22}}>↗</div>
        <p className="display text-2xl font-bold mb-2" style={{color:'var(--navy)'}}>View Shared Progress</p>
        <p style={{color:'var(--text-muted)',fontSize:13,marginBottom:28}}>
          Enter the 6-character share code to view someone&apos;s journey.
        </p>
        <form onSubmit={handleLookup} className="flex gap-2 justify-center">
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
              color:'var(--navy)',
              background:'var(--surface)',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
            required
          />
          <button type="submit" className="btn-primary">View</button>
        </form>
      </div>
      <Link href="/" className="label" style={{color:'var(--text-faint)',textDecoration:'none'}}>← Back to DailyConvo</Link>
    </div>
  )

  const { ownerName, completedDays, totalLessons, reflections } = data
  const pct = Math.round((completedDays.length / totalLessons) * 100)

  return (
    <div className="min-h-screen" style={{background:'var(--cream)'}}>

      {/* ── Header ── */}
      <header style={{background:'var(--surface)',borderBottom:'1px solid var(--border)'}}>
        <div className="max-w-lg mx-auto px-6 pt-5 pb-6">
          {/* Toggle — top right */}
          <div className="flex justify-end mb-4">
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

          {/* Hero logo */}
          <div className="flex justify-center mb-4">
            <img
              src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
              alt="DailyConvo"
              style={{width:260, maxWidth:'75vw', height:'auto', objectFit:'contain'}}
            />
          </div>
          <p className="label mb-2" style={{color:'var(--gold)'}}>Shared Progress</p>
          <p className="display text-3xl font-bold mb-4" style={{color:'var(--navy)', fontFamily:'var(--font-display)'}}>
            {ownerName}&apos;s Journey
          </p>
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="display text-4xl font-bold" style={{color:'var(--gold)', fontFamily:'var(--font-display)'}}>
              {pct}%
            </span>
            <div className="text-left">
              <p style={{color:'var(--navy)',fontWeight:600,fontSize:14}}>
                {completedDays.length} of {totalLessons} days
              </p>
              <p className="label" style={{color:'var(--text-faint)'}}>completed</p>
            </div>
          </div>
          <div className="track mt-2" style={{height:5}}>
            <div className="fill" style={{width:`${pct}%`}} />
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-6 py-8 space-y-5">

        {/* ── Days Grid ── */}
        <div className="card" style={{padding:'24px 28px'}}>
          <p className="label mb-4" style={{color:'var(--text-faint)'}}>Days Completed</p>
          <div className="flex flex-wrap gap-2">
            {Array.from({length: totalLessons}, (_, i) => i + 1).map(day => {
              const isDone = completedDays.includes(day)
              return (
                <div
                  key={day}
                  className="badge"
                  style={{
                    width:34,height:34,fontSize:11,
                    background: isDone ? 'var(--navy)' : 'transparent',
                    color: isDone ? 'var(--gold)' : 'var(--text-faint)',
                    border: isDone ? 'none' : '1.5px solid var(--border)',
                    fontWeight:700,
                  }}
                >
                  {isDone ? '✓' : day}
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Reflections ── */}
        {Object.keys(reflections).length > 0 && (
          <div className="card" style={{padding:'24px 28px'}}>
            <p className="label mb-4" style={{color:'var(--text-faint)'}}>Reflections</p>
            <div className="space-y-5">
              {Object.entries(reflections)
                .sort(([a], [b]) => parseInt(a) - parseInt(b))
                .map(([day, text]) => (
                  <div key={day} style={{borderLeft:`3px solid ${completedDays.includes(parseInt(day)) ? 'var(--gold)' : 'var(--border)'}`, paddingLeft:16}}>
                    <p className="label mb-1.5" style={{color:'var(--gold)'}}>Day {day}</p>
                    <p style={{color:'var(--text-muted)',fontSize:14,lineHeight:1.7,fontStyle:'italic'}}>
                      &ldquo;{text}&rdquo;
                    </p>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ── CTA ── */}
        <div className="card" style={{padding:'32px',textAlign:'center'}}>
          <p className="display text-lg font-semibold mb-2" style={{color:'var(--navy)',fontFamily:'var(--font-display)'}}>
            Begin Your Own Journey
          </p>
          <p style={{color:'var(--text-muted)',fontSize:13,marginBottom:24,lineHeight:1.6}}>
            30 days of practical communication skills — free to start.
          </p>
          <Link href="/" style={{textDecoration:'none'}}>
            <button className="btn-gold">Start DailyConvo →</button>
          </Link>
        </div>

      </main>

      <footer className="text-center py-8" style={{borderTop:'1px solid var(--border)',background:'var(--surface)'}}>
        <p className="display text-sm" style={{color:'var(--text-faint)',fontStyle:'italic',fontFamily:'var(--font-display)'}}>
          Clarity of thought. Confidence of voice.
        </p>
      </footer>
    </div>
  )
}
