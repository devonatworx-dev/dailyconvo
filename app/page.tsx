'use client'
import { useState, useEffect, FormEvent } from 'react'
import Link from 'next/link'
import { useTheme } from './ThemeProvider'

const WEEK_NAMES = ['Awareness & Foundations', 'Active Listening', 'Managing Interruption', 'Confident Speaking']
const WEEK_COLORS = ['#1a4899', '#1a6b5a', '#8a4f10', '#5a2d82']

interface Lesson {
  day: number; week: number; title: string
  concept: string; microPractice: string; reflection: string; tip: string
}
interface Progress {
  day: number; completed: number; practiceDone: number; reflection: string | null
}
interface HomeData { lessons: Lesson[]; progress: Record<number, Progress> }

export default function HomePage() {
  const { theme, toggle } = useTheme()
  const [data, setData] = useState<HomeData | null>(null)
  const [loading, setLoading] = useState(true)
  const [today, setToday] = useState(1)
  const [shareName, setShareName] = useState('')
  const [shareCode, setShareCode] = useState<string | null>(null)
  const [sharing, setSharing] = useState(false)

  useEffect(() => {
    fetch('/api/lessons')
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setData(d.data)
          const lessons: Lesson[] = d.data.lessons
          const progress: Record<number, Progress> = d.data.progress
          const uncompleted = lessons.find((l: Lesson) => !progress[l.day]?.completed)
          setToday(uncompleted ? uncompleted.day : 1)
        }
        setLoading(false)
      })
  }, [])

  const handleShare = async (e: FormEvent) => {
    e.preventDefault()
    if (!shareName.trim()) return
    setSharing(true)
    try {
      const res = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ownerName: shareName }),
      })
      const d = await res.json()
      if (d.success) setShareCode(d.data.code)
    } finally {
      setSharing(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5" style={{background:'var(--cream)'}}>
      <img src="/logo-new.png" alt="DailyConvo" style={{width:56,height:56,objectFit:'contain'}} />
      <p style={{color:'var(--text-faint)',fontSize:13}} className="label">Loading…</p>
    </div>
  )

  if (!data) return (
    <div className="min-h-screen flex items-center justify-center" style={{background:'var(--cream)'}}>
      <p style={{color:'var(--text-muted)',fontSize:14}}>Unable to load. Please refresh.</p>
    </div>
  )

  const { lessons, progress } = data
  const totalCompleted = Object.values(progress).filter(p => p.completed).length
  const totalLessons = lessons.length
  const pct = Math.round((totalCompleted / totalLessons) * 100)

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
              <p
                className="display text-xl font-bold"
                style={{color:'var(--navy)',fontFamily:'var(--font-display)',lineHeight:1.2}}
              >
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
                  {totalCompleted} of {totalLessons} days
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
                <div
                  key={w.number}
                  className="flex items-center gap-1.5"
                  style={{fontSize:11}}
                >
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
                  <span style={{color:'var(--text-muted)',fontWeight:500}}>
                    {done}/{total}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-6 py-8 space-y-8">

        {/* ── Today's Lesson ── */}
        {today <= 30 && (() => {
          const lesson = lessons.find(l => l.day === today)
          if (!lesson) return null
          const isDone = !!progress[today]?.completed
          const weekColor = WEEK_COLORS[lesson.week - 1]
          return (
            <div className="fade-up">
              <div className="card" style={{overflow:'hidden'}}>
                {/* Gold top bar */}
                <div style={{height:4, background:'linear-gradient(90deg, var(--gold), #d4a84b)'}} />
                <div style={{padding:'32px 32px 28px'}}>

                  <div className="flex items-center justify-between mb-4">
                    <span className="label" style={{color: weekColor}}>
                      {isDone ? '✓ Completed' : "Today's Lesson"}
                    </span>
                    <span
                      className="badge"
                      style={{
                        background: `${weekColor}18`,
                        color: weekColor,
                        width: 32, height: 32, fontSize: 11,
                      }}
                    >
                      {today}
                    </span>
                  </div>

                  <p
                    className="display text-3xl font-bold mb-3"
                    style={{color:'var(--navy)', fontFamily:'var(--font-display)', lineHeight:1.2}}
                  >
                    {lesson.title}
                  </p>

                  <p
                    className="text-sm leading-relaxed mb-6"
                    style={{color:'var(--text-muted)', lineHeight:1.7}}
                  >
                    {lesson.concept.slice(0, 130)}…
                  </p>

                  <Link href={`/lesson/${today}`} style={{textDecoration:'none'}}>
                    <button className="btn-gold" style={{width:'100%'}}>
                      {isDone ? 'Review Lesson' : 'Start Today\'s Lesson'}
                      <span>→</span>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          )
        })()}

        {/* ── Week Sections ── */}
        {weeks.map(week => (
          <section key={week.number} className="fade-up">
            {/* Week header */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="badge"
                style={{
                  background: `${week.color}18`,
                  color: week.color,
                  width: 40, height: 40, fontSize: 12,
                  border: `2px solid ${week.color}30`,
                }}
              >
                {week.number}
              </div>
              <div>
                <p className="label" style={{color: week.color}}>Week {week.number}</p>
                <p
                  className="font-semibold"
                  style={{color:'var(--navy)', fontSize:15, fontFamily:'var(--font-display)'}}
                >
                  {week.name}
                </p>
              </div>
            </div>

            {/* Gold divider */}
            <div className="divider mb-4" />

            {/* Lesson list */}
            <div className="space-y-2">
              {week.lessons.map(lesson => {
                const p = progress[lesson.day]
                const isCompleted = !!p?.completed
                const isToday = lesson.day === today
                return (
                  <Link key={lesson.day} href={`/lesson/${lesson.day}`} style={{textDecoration:'none'}}>
                    <div
                      className="card"
                      style={{
                        padding:'14px 18px',
                        borderColor: isToday ? week.color : undefined,
                        borderWidth: isToday ? '1.5px' : '1px',
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="badge"
                          style={{
                            background: isCompleted ? week.color : 'transparent',
                            color: isCompleted ? 'white' : week.color,
                            border: isCompleted ? 'none' : `2px solid ${week.color}40`,
                            width: 34, height: 34, fontSize: 11,
                          }}
                        >
                          {isCompleted ? '✓' : lesson.day}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className="font-semibold"
                            style={{
                              color: isCompleted ? week.color : 'var(--navy)',
                              fontSize: 14,
                              fontFamily: isCompleted ? 'var(--font-display)' : 'var(--font-body)',
                            }}
                          >
                            {lesson.title}
                          </p>
                          {p?.reflection && (
                            <p
                              className="text-xs mt-1 italic truncate"
                              style={{color:'var(--text-faint)', lineHeight:1.5}}
                            >
                              "{p.reflection}"
                            </p>
                          )}
                        </div>
                        {isToday && !isCompleted && (
                          <span
                            className="label"
                            style={{
                              background:`${week.color}14`,
                              color:week.color,
                              padding:'3px 10px',
                              borderRadius:99,
                              whiteSpace:'nowrap',
                              fontSize:9,
                            }}
                          >
                            Today
                          </span>
                        )}
                        <span style={{color:'var(--text-faint)',fontSize:13}}>→</span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        ))}

        {/* ── Share ── */}
        <section className="fade-up">
          <div className="divider mb-6" />
          <div className="card" style={{padding:'28px 32px'}}>
            <div className="flex items-start gap-4 mb-5">
              <div
                className="badge"
                style={{
                  background:'var(--gold-light)',
                  color:'var(--gold)',
                  width:44,height:44,
                  border:'2px solid rgba(196,147,63,0.2)',
                  fontSize:16,
                  flexShrink:0,
                }}
              >
                ↗
              </div>
              <div>
                <p
                  className="font-semibold mb-1"
                  style={{color:'var(--navy)', fontSize:16, fontFamily:'var(--font-display)'}}
                >
                  Share Your Progress
                </p>
                <p style={{color:'var(--text-muted)', fontSize:13, lineHeight:1.6}}>
                  Invite a colleague or mentor to follow your journey and reflections.
                </p>
              </div>
            </div>

            {shareCode ? (
              <div
                style={{
                  background:'var(--navy)',
                  borderRadius:'var(--radius)',
                  padding:'24px',
                  textAlign:'center',
                }}
              >
                <p className="label mb-3" style={{color:'rgba(255,255,255,0.5)'}}>
                  Your Share Code
                </p>
                <p
                  className="text-4xl font-bold tracking-widest mb-2"
                  style={{color:'var(--gold)', fontFamily:'var(--font-display)'}}
                >
                  {shareCode}
                </p>
                <p style={{color:'rgba(255,255,255,0.45)', fontSize:12}}>
                  Visit <strong>/share/{shareCode}</strong> to share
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
                  {sharing ? 'Generating…' : 'Generate Code'}
                </button>
              </form>
            )}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer
        className="text-center py-10"
        style={{borderTop:'1px solid var(--border)', background:'var(--surface)'}}
      >
        <p
          className="display text-sm"
          style={{color:'var(--text-faint)', fontFamily:'var(--font-display)', fontStyle:'italic'}}
        >
          Clarity of thought. Confidence of voice.
        </p>
        <p className="label mt-2">DailyConvo © 2026</p>
      </footer>
    </div>
  )
}
