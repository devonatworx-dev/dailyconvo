'use client'
import { useState, useEffect, FormEvent } from 'react'
import Link from 'next/link'
import { useTheme } from './ThemeProvider'

const WEEK_NAMES = ['Awareness & Foundations', 'Active Listening', 'Managing Interruption', 'Confident Speaking']
const WEEK_COLORS = ['#1a4899', '#1a6b5a', '#8a4f10', '#5a2d82']
const STORAGE_KEY = 'daily-convo-progress'
const LESSONS_URL = '/api/lessons'

interface Lesson {
  day: number; week: number; title: string
  concept: string; microPractice: string; reflection: string; tip: string
}
interface DayProgress { completed: number; practiceDone: number; reflection: string | null }

function loadProgress(): Record<number, DayProgress> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch { return {} }
}

function saveProgress(progress: Record<number, DayProgress>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch { /* ignore */ }
}

export default function HomePage() {
  const { theme, toggle } = useTheme()
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [progress, setProgress] = useState<Record<number, DayProgress>>({})
  const [today, setToday] = useState(1)
  const [shareName, setShareName] = useState('')
  const [shareUrl, setShareUrl] = useState<string | null>(null)
  const [sharing, setSharing] = useState(false)

  // Load lessons + restore progress from localStorage
  useEffect(() => {
    const stored = loadProgress()
    setProgress(stored)

    fetch(LESSONS_URL)
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setLessons(d.data.lessons)
          // Find first uncompleted day
          const all: Lesson[] = d.data.lessons
          const uncompleted = all.find((l: Lesson) => !stored[l.day]?.completed)
          setToday(uncompleted ? uncompleted.day : 1)
        }
      })
  }, [])

  const handleProgressUpdate = (day: number, update: Partial<DayProgress>) => {
    const next = {
      ...progress,
      [day]: {
        completed: progress[day]?.completed || 0,
        practiceDone: progress[day]?.practiceDone || 0,
        reflection: progress[day]?.reflection || null,
        ...update,
      },
    }
    setProgress(next)
    saveProgress(next)
  }

  // Share: encode ownerName + progress into URL-safe base64, build shareable link
  const handleShare = async (e: FormEvent) => {
    e.preventDefault()
    if (!shareName.trim()) return
    setSharing(true)
    try {
      const res = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ownerName: shareName.trim(), progress }),
      })
      const d = await res.json()
      if (d.success) {
        const { code, encoded } = d.data
        // Full shareable URL — encodes progress in ?d= param for the share page to read
        const fullUrl = `${window.location.origin}/share/${code}?d=${encoded}`
        setShareUrl(fullUrl)
      }
    } finally {
      setSharing(false)
    }
  }

  if (lessons.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5" style={{background:'var(--cream)'}}>
      <img src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'} alt="DailyConvo" style={{width:160, height:'auto', objectFit:'contain'}} />
      <p style={{color:'var(--text-faint)',fontSize:12}} className="label">Loading…</p>
    </div>
  )

  const totalCompleted = Object.values(progress).filter(p => p.completed).length
  const pct = Math.round((totalCompleted / lessons.length) * 100)

  const weeks = [1, 2, 3, 4].map(w => ({
    number: w,
    name: WEEK_NAMES[w - 1],
    color: WEEK_COLORS[w - 1],
    lessons: lessons.filter(l => l.week === w),
  }))

  return (
    <div className="min-h-screen" style={{background:'var(--cream)'}}>

      {/* ── Header ── */}
      <header style={{background:'var(--surface)', borderBottom:'1px solid var(--border)'}}>

        {/* Hero logo — centered above the main header */}
        <div className="flex justify-center pt-8 pb-4">
          <img
            src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
            alt="DailyConvo"
            style={{width:280, maxWidth:'80vw', height:'auto', objectFit:'contain'}}
          />
        </div>

        <div className="max-w-xl mx-auto px-6 pb-6">

          {/* Top bar */}
          <div className="flex items-center justify-between">
            <div>
              <p className="display text-xl font-bold" style={{color:'var(--navy)',fontFamily:'var(--font-display)',lineHeight:1.2}}>
                DailyConvo
              </p>
              <p className="label mt-0.5">30-Day Programme</p>
            </div>
            <div className="flex items-center gap-4">
              {/* Theme toggle */}
              <div className="toggle-wrap" onClick={toggle} role="switch" aria-checked={theme === 'dark'} tabIndex={0}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') toggle() }}>
                <div className={`toggle-track ${theme === 'dark' ? 'active' : ''}`}>
                  <div className="toggle-thumb" />
                </div>
                <span className={`toggle-label ${theme === 'dark' ? 'active' : ''}`}>
                  {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </span>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold" style={{color:'var(--gold)',fontFamily:'var(--font-display)'}}>
                  {pct}%
                </p>
                <p style={{color:'var(--text-faint)',fontSize:11}} className="label mt-0.5">
                  {totalCompleted} of {lessons.length} days
                </p>
              </div>
            </div>
          </div>

          {/* Progress track */}
          <div className="track">
            <div className="fill" style={{width:`${pct}%`}} />
          </div>

          {/* Week summary pills */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {weeks.map(w => {
              const done = w.lessons.filter(l => progress[l.day]?.completed).length
              const total = w.lessons.length
              return (
                <div key={w.number} className="flex items-center gap-1.5" style={{fontSize:11}}>
                  <div
                    className="badge"
                    style={{
                      width:22,height:22,fontSize:10,
                      background: done === total ? w.color : `${w.color}18`,
                      color: done === total ? 'white' : w.color,
                    }}
                  >
                    {done === total ? '✓' : `W${w.number}`}
                  </div>
                  <span style={{color:'var(--text-muted)',fontWeight:500}}>{done}/{total}</span>
                </div>
              )
            })}
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-6 py-8 space-y-8">

        {/* ── Today's Lesson ── */}
        {(() => {
          const lesson = lessons.find(l => l.day === today) || lessons[0]
          const lp = progress[lesson.day]
          return (
            <section className="fade-up">
              <div className="card" style={{overflow:'hidden'}}>
                <div style={{height:5, background:'linear-gradient(90deg, var(--navy), var(--navy-light))'}} />
                <div style={{padding:'28px 32px 24px'}}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="badge"
                        style={{
                          background:`${WEEK_COLORS[lesson.week-1]}18`,
                          color:WEEK_COLORS[lesson.week-1],
                          width:28,height:28,fontSize:10,
                          border:`1.5px solid ${WEEK_COLORS[lesson.week-1]}30`,
                        }}
                      >
                        {lesson.day}
                      </span>
                      <span className="label" style={{color:WEEK_COLORS[lesson.week-1]}}>Week {lesson.week}</span>
                    </div>
                    {lp?.completed ? (
                      <span style={{background:'var(--success-bg)',color:'var(--success)',padding:'4px 12px',borderRadius:99,fontSize:11,fontWeight:700}}>✓ Done</span>
                    ) : (
                      <span className="label" style={{color:'var(--text-faint)'}}>In Progress</span>
                    )}
                  </div>
                  <h2 className="display text-2xl font-bold mb-3" style={{color:'var(--navy)',fontFamily:'var(--font-display)'}}>
                    {lesson.title}
                  </h2>
                  <p style={{color:'var(--text-muted)',fontSize:14,lineHeight:1.75}}>
                    {lesson.concept.slice(0, 160)}…
                  </p>
                  <div className="flex gap-3 mt-5">
                    <Link href={`/lesson/${lesson.day}`} style={{textDecoration:'none'}}>
                      <button className="btn-gold">Start Day {lesson.day} →</button>
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )
        })()}

        {/* ── Week Overview ── */}
        <section>
          <h3 className="display text-lg font-bold mb-4" style={{color:'var(--navy)',fontFamily:'var(--font-display)'}}>
            Your Journey
          </h3>
          <div className="space-y-3">
            {weeks.map(w => (
              <div key={w.number} className="card" style={{padding:'18px 20px'}}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="badge"
                      style={{background:w.color,color:'white',width:24,height:24,fontSize:11}}
                    >
                      {w.number}
                    </span>
                    <div>
                      <p className="font-semibold" style={{color:'var(--navy)',fontSize:14}}>{w.name}</p>
                      <p className="label" style={{color:'var(--text-faint)'}}>Week {w.number}</p>
                    </div>
                  </div>
                  <span className="font-bold" style={{color:w.color,fontSize:15}}>
                    {w.lessons.filter(l => progress[l.day]?.completed).length}/{w.lessons.length}
                  </span>
                </div>
                <div className="track" style={{height:3}}>
                  <div
                    className="fill"
                    style={{
                      width:`${(w.lessons.filter(l => progress[l.day]?.completed).length / w.lessons.length) * 100}%`,
                      background: w.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Your DailyConvo Link ── */}
        <section className="fade-up">
          <div className="card" style={{padding:'28px 32px'}}>
            <div className="flex items-start gap-4 mb-5">
              <div
                className="badge"
                style={{background:'var(--gold-light)',color:'var(--gold)',width:44,height:44,fontSize:18,flexShrink:0}}
              >
                ↗
              </div>
              <div>
                <p className="font-semibold mb-1" style={{color:'var(--navy)',fontSize:16,fontFamily:'var(--font-display)'}}>
                  Your DailyConvo Link
                </p>
                <p style={{color:'var(--text-muted)',fontSize:13,lineHeight:1.6}}>
                  Save your progress and return anytime with this link — bookmark it to pick up where you left off.
                </p>
              </div>
            </div>

            {shareUrl ? (
              <div className="share-box" style={{background:'var(--navy)',borderRadius:'var(--radius)',padding:'24px',textAlign:'center'}}>
                <p className="label mb-3 share-box-label">Your DailyConvo Link</p>
                <p
                  className="share-code-display text-4xl font-bold tracking-widest mb-2"
                  style={{fontFamily:'var(--font-display)'}}
                >
                  {shareUrl.split('/share/')[1]?.split('?')[0]}
                </p>
                <p className="share-box-subtext" style={{fontSize:12,marginBottom:16}}>
                  Save this link to return anytime with your progress intact.
                </p>
                <div className="share-link-text" style={{background:'rgba(255,255,255,0.08)',borderRadius:8,padding:'10px 14px',marginBottom:16,wordBreak:'break-all',fontSize:12}}>
                  {shareUrl}
                </div>
                <button
                  className="btn-gold"
                  style={{width:'100%'}}
                  onClick={() => { navigator.clipboard.writeText(shareUrl).catch(() => {}) }}
                >
                  Copy Link
                </button>
                <p className="share-hint" style={{fontSize:11,marginTop:10}}>
                  Bookmark this in your browser — your progress is saved in the link itself.
                </p>
              </div>
            ) : (
              <form onSubmit={handleShare} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Your name"
                  value={shareName}
                  onChange={e => setShareName(e.target.value)}
                  className="flex-1"
                  style={{
                    padding:'11px 16px',
                    border:'1.5px solid var(--border)',
                    borderRadius:'var(--radius-sm)',
                    fontSize:14,
                    outline:'none',
                    background:'var(--cream)',
                    color:'var(--navy)',
                    fontFamily:'var(--font-body)',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  required
                />
                <button type="submit" disabled={sharing} className="btn-primary btn-generate">
                  {sharing ? 'Generating…' : 'Save & Get Link'}
                </button>
              </form>
            )}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="text-center py-10" style={{borderTop:'1px solid var(--border)', background:'var(--surface)'}}>
        <p className="display text-sm" style={{color:'var(--text-faint)', fontFamily:'var(--font-display)', fontStyle:'italic'}}>
          Clarity of thought. Confidence of voice.
        </p>
        <p className="label mt-2">DailyConvo © 2026</p>
      </footer>
    </div>
  )
}
