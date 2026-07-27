'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from '../../ThemeProvider'

const WEEK_NAMES = ['Awareness & Foundations', 'Active Listening', 'Managing Interruption', 'Confident Speaking']
const WEEK_COLORS = ['#1a4899', '#1a6b5a', '#8a4f10', '#5a2d82']
const STORAGE_KEY = 'daily-convo-progress'

interface LessonData {
  day: number; week: number; title: string
  concept: string; microPractice: string; reflection: string; tip: string
}
interface DayProgress { completed: number; practiceDone: number; reflection: string | null }

function loadProgress(): Record<number, DayProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch { return {} }
}

function saveProgressToStorage(progress: Record<number, DayProgress>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch { /* ignore */ }
}

export default function LessonPage({ params }: { params: Promise<{ day: string }> }) {
  const { theme, toggle } = useTheme()
  const [day, setDay] = useState<number>(1)
  const [resolvedParams, setResolvedParams] = useState<{ day: string } | null>(null)
  const [lesson, setLesson] = useState<LessonData | null>(null)
  const [loading, setLoading] = useState(true)
  const [completed, setCompleted] = useState(false)
  const [practiceDone, setPracticeDone] = useState(false)
  const [reflection, setReflection] = useState('')
  const [saved, setSaved] = useState(false)
  const [showAllLessons, setShowAllLessons] = useState(false)
  const [progress, setProgress] = useState<Record<number, DayProgress>>({})

  useEffect(() => {
    params.then(p => {
      setResolvedParams(p)
      setDay(parseInt(p.day))
    })
  }, [params])

  // Load lesson data + restore progress from localStorage
  useEffect(() => {
    if (!resolvedParams) return

    const dayNum = parseInt(resolvedParams.day)
    const stored = loadProgress()
    setProgress(stored)
    const lp = stored[dayNum]
    if (lp) {
      setCompleted(!!lp.completed)
      setPracticeDone(!!lp.practiceDone)
      setReflection(lp.reflection || '')
    }

    fetch('/api/lessons')
      .then(r => r.json())
      .then(d => {
        if (d.success && d.data && d.data.lessons) {
          const found = d.data.lessons.find((l: LessonData) => l.day === dayNum)
          if (found) setLesson(found)
        }
        setLoading(false)
      })
  }, [resolvedParams])

  const persistProgress = (updates: Partial<DayProgress>) => {
    const current = loadProgress()
    const next = {
      ...current,
      [day]: {
        completed: current[day]?.completed || 0,
        practiceDone: current[day]?.practiceDone || 0,
        reflection: current[day]?.reflection || null,
        ...updates,
      },
    }
    saveProgressToStorage(next)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleComplete = () => {
    const next = !completed
    setCompleted(next)
    persistProgress({ completed: next ? 1 : 0 })
  }
  const handlePracticeDone = () => {
    const next = !practiceDone
    setPracticeDone(next)
    persistProgress({ practiceDone: next ? 1 : 0 })
  }
  const handleReflectionSave = () => {
    persistProgress({ reflection })
  }

  if (loading || !resolvedParams) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5" style={{background:'var(--cream)'}}>
      <img src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'} alt="DailyConvo" style={{width:120, height:'auto', objectFit:'contain'}} />
      <p style={{color:'var(--text-faint)',fontSize:12}} className="label">Loading lesson…</p>
    </div>
  )

  if (!lesson) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4" style={{background:'var(--cream)'}}>
      <img src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'} alt="DailyConvo" style={{width:120, height:'auto', objectFit:'contain'}} />
      <p className="display text-2xl" style={{color:'var(--navy)'}}>Lesson not found</p>
      <Link href="/" style={{color:'var(--gold)',fontSize:14,textDecoration:'none'}}>← Return home</Link>
    </div>
  )

  const weekColor = WEEK_COLORS[lesson.week - 1]
  const prevDay = lesson.day > 1 ? lesson.day - 1 : null
  const nextDay = lesson.day < 30 ? lesson.day + 1 : null

  return (
    <div className="min-h-screen" style={{background:'var(--cream)'}}>

      {/* Hero logo — centered above the sticky nav */}
      <div className="flex justify-center pt-6 pb-2">
        <img
          src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
          alt="DailyConvo"
          style={{width:220, maxWidth:'70vw', height:'auto', objectFit:'contain'}}
        />
      </div>

      {/* ── Sticky Nav ── */}
      {/* ── Sticky Nav ── */}
      <header className="nav-header" style={{zIndex:30}}>
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between gap-3">

          {/* Left: back + day badge */}
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-1" style={{textDecoration:'none', color:'var(--text-muted)', fontSize:12, fontWeight:500}}>
              <span style={{fontSize:14}}>←</span>
            </Link>
            <div className="flex items-center gap-1.5">
              <span
                className="badge"
                style={{
                  background:`${weekColor}18`,
                  color:weekColor,
                  width:26,height:26,fontSize:10,
                  fontWeight:700,
                  border:`1.5px solid ${weekColor}30`,
                }}
              >
                {day}
              </span>
            </div>
          </div>

          {/* Center: section skip nav */}
          <div className="flex items-center gap-1 flex-1 justify-center">
            <a href="#concept" className="section-tab" style={{color:weekColor}} title="The Concept">I</a>
            <span style={{color:'var(--border)',fontSize:10}}>·</span>
            <a href="#practice" className="section-tab" style={{color:'var(--gold)'}} title="Today's Practice">II</a>
            <span style={{color:'var(--border)',fontSize:10}}>·</span>
            <a href="#reflection" className="section-tab" style={{color:'var(--text-faint)'}} title="Reflection">III</a>
          </div>

          {/* Right: all lessons + toggle */}
          <div className="flex items-center gap-2">
            <button
              className="all-lessons-btn"
              onClick={() => setShowAllLessons(v => !v)}
              style={{
                display:'flex', alignItems:'center', gap:5,
                padding:'5px 10px',
                border:'1.5px solid var(--border)',
                borderRadius:'var(--radius-sm)',
                background:'transparent',
                color:'var(--text-muted)',
                fontSize:11, fontWeight:600,
                cursor:'pointer',
                fontFamily:'var(--font-body)',
                whiteSpace:'nowrap',
              }}
            >
              All Days
              <span style={{fontSize:10, transform:'rotate(' + (showAllLessons ? 180 : 0) + 'deg)', transition:'transform 0.2s'}}>▼</span>
            </button>

            <div className="toggle-wrap" onClick={toggle} role="switch" aria-checked={theme === 'dark'} tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') toggle() }}>
              <div className={`toggle-track ${theme === 'dark' ? 'active' : ''}`}>
                <div className="toggle-thumb" />
              </div>
            </div>
          </div>
        </div>

        {/* All Lessons dropdown */}
        {showAllLessons && (
          <div className="all-lessons-panel">
            {[1,2,3,4].map(w => (
              <div key={w} className="mb-3">
                <p className="label mb-2" style={{color:WEEK_COLORS[w-1], padding:'0 16px'}}>
                  Week {w} — {WEEK_NAMES[w-1]}
                </p>
                <div className="flex flex-wrap gap-1.5 px-4 pb-1">
                  {Array.from({length:7}, (_, i) => w * 7 - 7 + i + 1)
                    .filter(d => d <= 30)
                    .map(d => {
                      const isDone = progress[d]?.completed
                      const isCurrent = d === day
                      return (
                        <a
                          key={d}
                          href={`/lesson/${d}`}
                          className={`all-lesson-dot ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}
                          style={{
                            width:32, height:32,
                            borderRadius:'50%',
                            display:'flex', alignItems:'center', justifyContent:'center',
                            fontSize:11, fontWeight:700,
                            textDecoration:'none',
                          }}
                          onClick={() => setShowAllLessons(false)}
                        >
                          {isDone ? '✓' : d}
                        </a>
                      )
                    })}
                </div>
              </div>
            ))}
          </div>
        )}
      </header>

      <main className="max-w-lg mx-auto px-6 py-8 space-y-5">

        {/* ── Title Card ── */}
        <div className="card fade-up" style={{overflow:'hidden'}}>
          <div style={{height:5, background:'linear-gradient(90deg, var(--navy), var(--navy-light))'}} />
          <div style={{padding:'28px 32px 24px'}}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="badge" style={{background:`${weekColor}18`,color:weekColor,width:28,height:28,fontSize:10,border:`1.5px solid ${weekColor}30`}}>
                  {lesson.day}
                </span>
                <span className="label" style={{color:weekColor}}>Week {lesson.week}</span>
              </div>
              {completed && (
                <span style={{background:'var(--success-bg)',color:'var(--success)',padding:'4px 12px',borderRadius:99,fontSize:11,fontWeight:700,letterSpacing:'0.04em'}}>
                  ✓ Complete
                </span>
              )}
            </div>
            <h1 className="display text-3xl font-bold mb-2" style={{color:'var(--navy)', fontFamily:'var(--font-display)', lineHeight:1.2}}>
              {lesson.title}
            </h1>
            <p className="label" style={{color:'var(--text-faint)'}}>{WEEK_NAMES[lesson.week - 1]}</p>
          </div>
        </div>

        {/* ── Concept ── */}
        <div id="concept" className="card fade-up" style={{padding:'24px 28px', borderLeft:`4px solid ${weekColor}`}}>
          <div className="flex items-center gap-2 mb-3">
            <span className="display text-xl font-bold" style={{color:weekColor, fontFamily:'var(--font-display)', fontSize:18}}>I.</span>
            <p className="label" style={{color:weekColor}}>The Concept</p>
          </div>
          <p className="text-sm" style={{color:'var(--text-muted)', lineHeight:1.8}}>{lesson.concept}</p>
        </div>

        {/* ── Pro Tip — featured above Practice ── */}
        <div className="fade-up" style={{animationDelay:'100ms'}}>
          <div className="pro-tip-card">
            <div className="flex items-start gap-3">
              <span className="tip-star-icon" style={{fontSize:22, flexShrink:0, marginTop:1, color:'var(--gold)'}}>✦</span>
              <div>
                <p className="label mb-1 tip-label" style={{color:'rgba(196,147,63,0.6)'}}>Pro Tip</p>
                <p className="tip-text" style={{color:'var(--gold)', fontSize:15, lineHeight:1.75, fontStyle:'italic'}}>
                  {lesson.tip}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Micro-Practice ── */}
        <div id="practice" className="card fade-up" style={{padding:'24px 28px', borderLeft:'4px solid var(--gold)'}}>
          <div className="flex items-center gap-2 mb-3">
            <span className="display text-xl font-bold" style={{color:'var(--gold)', fontFamily:'var(--font-display)', fontSize:18}}>II.</span>
            <p className="label" style={{color:'var(--gold)'}}>Today&apos;s Practice</p>
          </div>
          <p className="text-sm mb-5" style={{color:'var(--text-muted)', lineHeight:1.8}}>{lesson.microPractice}</p>

          <button
            onClick={handlePracticeDone}
            className={`practice-btn${practiceDone ? ' done' : ''}`}
            style={{
              display:'flex', alignItems:'center', gap:10, padding:'12px 18px',
              borderRadius:'var(--radius-sm)',
              border: practiceDone ? 'none' : '1.5px solid var(--border)',
              background: practiceDone ? 'var(--success-bg)' : 'transparent',
              color: practiceDone ? 'var(--success)' : 'var(--text-muted)',
              fontWeight:600, fontSize:13, cursor:'pointer', transition:'all 0.2s ease',
              width:'100%', fontFamily:'var(--font-body)',
            }}
          >
            <span style={{fontSize:18}}>{practiceDone ? '✓' : '○'}</span>
            {practiceDone ? 'Practice completed today' : 'Mark practice as done'}
          </button>
        </div>

        {/* ── Reflection ── */}
        <div id="reflection" className="card fade-up" style={{padding:'24px 28px'}}>
          <div className="flex items-center gap-2 mb-4">
            <span className="display text-xl font-bold" style={{color:'var(--text-faint)', fontFamily:'var(--font-display)', fontSize:18}}>III.</span>
            <p className="label">Reflection</p>
          </div>
          <p className="text-sm italic mb-4" style={{color:'var(--text-muted)', lineHeight:1.7}}>
            {lesson.reflection}
          </p>
          <textarea
            value={reflection}
            onChange={e => setReflection(e.target.value)}
            placeholder="What came up for you today? What will you do differently?"
            rows={4}
            className="w-full"
            style={{
              padding:'12px 16px',
              border:'1.5px solid var(--border)',
              borderRadius:'var(--radius-sm)',
              fontSize:14, lineHeight:1.7, outline:'none',
              color:'var(--navy)',
              background:'var(--cream)',
              fontFamily:'var(--font-body)',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => { e.target.style.borderColor = 'var(--border)'; handleReflectionSave() }}
          />
        </div>

        {/* ── Complete ── */}
        <div className="fade-up">
          <button
            onClick={handleComplete}
            className={completed ? 'btn-done' : 'btn-todo'}
          >
            {saved ? '✓ Saved' : completed ? '✓ Day Completed' : 'Mark Day as Complete'}
          </button>
        </div>

        {/* ── Week label ── */}
        <div className="text-center py-2">
          <p className="label" style={{color:'var(--text-faint)'}}>{WEEK_NAMES[lesson.week - 1]}</p>
        </div>

        {/* ── Navigation ── */}
        <div className="flex justify-between items-center pt-1 pb-4">
          {prevDay ? (
            <Link href={`/lesson/${prevDay}`} className="btn-outline" style={{textDecoration:'none', display:'flex', alignItems:'center', gap:4}}>
              ← Day {prevDay}
            </Link>
          ) : <div />}
          {nextDay && (
            <Link
              href={`/lesson/${nextDay}`}
              style={{
                textDecoration:'none', display:'flex', alignItems:'center', gap:4,
                background:'var(--gold)', color:'white', fontWeight:700, fontSize:13,
                padding:'10px 18px', borderRadius:'var(--radius-sm)', fontFamily:'var(--font-body)',
              }}
            >
              Day {nextDay} →
            </Link>
          )}
        </div>

      </main>
    </div>
  )
}
