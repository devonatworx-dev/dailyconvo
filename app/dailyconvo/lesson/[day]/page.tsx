'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from '@/app/ThemeProvider'
import curriculum, { LESSONS } from '@/lib/curriculum'

const WEEK_NAMES = ['Awareness & Foundations', 'Active Listening', 'Managing Interruption', 'Confident Speaking']
const STORAGE_KEY = 'daily-convo-progress'

interface DayProgress { completed: number; practiceDone: number; reflection: string | null }

function loadProgress(): Record<number, DayProgress> {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') } catch { return {} }
}

function saveProgressToStorage(progress: Record<number, DayProgress>) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)) } catch { /* ignore */ }
}

function b64encode(obj: unknown): string {
  return Buffer.from(JSON.stringify(obj)).toString('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

export default function LessonPage({ params }: { params: Promise<{ day: string }> }) {
  const { theme, toggle } = useTheme()
  const [day, setDay] = useState(1)
  const [resolvedParams, setResolvedParams] = useState<{ day: string } | null>(null)
  const [lesson, setLesson] = useState<typeof LESSONS[0] | null>(null)
  const [loading, setLoading] = useState(true)
  const [invalidDay, setInvalidDay] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [practiceDone, setPracticeDone] = useState(false)
  const [reflection, setReflection] = useState('')
  const [saved, setSaved] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [progress, setProgress] = useState<Record<number, DayProgress>>({})
  const [shareOpen, setShareOpen] = useState(false)
  const [shareName, setShareName] = useState('')
  const [shareLink, setShareLink] = useState('')
  const [shareCopied, setShareCopied] = useState(false)
  const [shareLoading, setShareLoading] = useState(false)

  useEffect(() => { params.then(p => { setResolvedParams(p); setDay(parseInt(p.day)) }) }, [params])

  useEffect(() => {
    if (!resolvedParams) return
    const dayNum = parseInt(resolvedParams.day)
    const valid = dayNum >= 1 && dayNum <= LESSONS.length
    if (!valid) { setInvalidDay(true); setLoading(false); return }
    setInvalidDay(false)
    const stored = loadProgress()
    setProgress(stored)
    const lessonData = curriculum.LESSONS.find(l => l.day === dayNum)!
    setLesson(lessonData)
    const state = stored[dayNum] || { completed: 0, practiceDone: 0, reflection: null }
    setCompleted(state.completed === 1)
    setPracticeDone(state.practiceDone === 1)
    setReflection(state.reflection || '')
    setLoading(false)
  }, [resolvedParams])

  const saveState = (updates: Partial<DayProgress>) => {
    const dayNum = parseInt(resolvedParams?.day || '1')
    const next = { ...progress, [dayNum]: { ...(progress[dayNum] || { completed: 0, practiceDone: 0, reflection: null }), ...updates } }
    setProgress(next)
    saveProgressToStorage(next)
  }

  const handleMarkComplete = () => {
    const next = !completed
    setCompleted(next)
    saveState({ completed: next ? 1 : 0 })
  }

  const handlePracticeComplete = () => {
    const next = !practiceDone
    setPracticeDone(next)
    saveState({ practiceDone: next ? 1 : 0 })
  }

  const handleReflectionSave = () => {
    saveState({ reflection })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleGetShareLink = async () => {
    if (!shareName.trim()) return
    setShareLoading(true)
    try {
      const res = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ownerName: shareName.trim(), progress }),
      })
      const json = await res.json()
      if (json.success) {
        const params = new URLSearchParams({ d: json.data.encoded })
        const link = `${window.location.origin}/dailyconvo/share/${json.data.code}?${params}`
        setShareLink(link)
      }
    } finally {
      setShareLoading(false)
    }
  }

  const handleCopyLink = async () => {
    if (!shareLink) return
    try {
      await navigator.clipboard.writeText(shareLink)
      setShareCopied(true)
      setTimeout(() => setShareCopied(false), 2000)
    } catch { /* clipboard unavailable */ }
  }

  const currentDay = day
  const totalDays = curriculum.LESSONS.length

  if (invalidDay) return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
      <p style={{ color: 'var(--text-faint)', fontSize: 13 }} className="label">Day not found</p>
      <Link href="/dailyconvo/lesson/1" style={{ color: 'var(--gold)', fontFamily: 'var(--font-body)', fontSize: 14 }}>← Start from Day 1</Link>
    </div>
  )
  if (loading || !lesson) return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <img src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'} alt="DailyConvo" style={{ width: 200, height: 'auto', objectFit: 'contain' }} />
      <p style={{ color: 'var(--text-faint)', fontSize: 13 }} className="label">Loading day {currentDay}…</p>
    </div>
  )

  const weekNum = Math.ceil(lesson.day / 7)
  const weekColor = ['#1a4899', '#1a6b5a', '#8a4f10', '#5a2d82'][weekNum - 1]

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100dvh' }}>

      {/* ── Sticky Nav ── */}
      <header style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 30,
      }}>
        <div style={{
          maxWidth: 680,
          margin: '0 auto',
          padding: '0 20px',
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}>
          {/* Left: day badge + back */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Link href="/dailyconvo" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: 13, fontWeight: 500 }}>← All Days</Link>
            <span style={{
              background: weekColor,
              color: 'white',
              padding: '3px 10px',
              borderRadius: 99,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.04em',
            }}>
              Day {lesson.day}
            </span>
          </div>

          {/* Center: section skip tabs */}
          <div style={{ display: 'flex', gap: 4 }}>
            {[
              { label: 'I', title: 'Concept', target: 'concept' },
              { label: 'II', title: 'Practice', target: 'practice' },
              { label: 'III', title: 'Reflection', target: 'reflection' },
            ].map(tab => (
              <a key={tab.label} href={`#${tab.target}`} title={tab.title} className="section-tab">
                {tab.label}
              </a>
            ))}
          </div>

          {/* Right: All Days + toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={() => setShowAll(v => !v)}
              style={{
                background: 'none',
                border: '1px solid var(--border)',
                borderRadius: 6,
                padding: '4px 10px',
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
              }}
            >
              All Days {showAll ? '▲' : '▼'}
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
        {showAll && (
          <div style={{
            borderTop: '1px solid var(--border)',
            background: 'var(--surface)',
            padding: '12px 20px 16px',
            maxWidth: 680,
            margin: '0 auto',
          }}>
            {[1, 2, 3, 4].map(wk => {
              const days = curriculum.LESSONS.filter(l => l.week === wk)
              return (
                <div key={wk} style={{ marginBottom: 10 }}>
                  <p className="label" style={{ color: 'var(--text-faint)', fontSize: 10, marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Week {wk} — {WEEK_NAMES[wk - 1]}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {days.map(l => {
                      const state = progress[l.day]
                      const isDone = state?.completed === 1
                      const isCurrent = l.day === currentDay
                      return (
                        <Link
                          key={l.day}
                          href={`/dailyconvo/lesson/${l.day}`}
                          onClick={() => setShowAll(false)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 28,
                            height: 28,
                            borderRadius: '50%',
                            fontSize: 11,
                            fontWeight: isCurrent ? 700 : 500,
                            textDecoration: 'none',
                            background: isDone ? 'var(--navy)' : isCurrent ? 'var(--gold)' : 'transparent',
                            color: isDone ? 'white' : isCurrent ? 'white' : 'var(--text-muted)',
                            border: isCurrent ? `2px solid var(--gold)` : `1px solid ${isDone ? 'var(--navy)' : 'var(--border)'}`,
                            boxShadow: isCurrent ? '0 0 0 3px rgba(196,147,63,0.2)' : 'none',
                          }}
                        >
                          {isDone ? '✓' : l.day}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </header>

      {/* ── Hero logo ── */}
      <div style={{ textAlign: 'center', padding: '28px 24px 0' }}>
        <Link href="/">
          <img
            src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
            alt="DailyConvo"
            style={{ width: 180, maxWidth: '60vw', height: 'auto', objectFit: 'contain', cursor: 'pointer' }}
          />
        </Link>
      </div>

      {/* ── Main content ── */}
      <main style={{ maxWidth: 680, margin: '0 auto', padding: '24px 20px 80px' }}>

        {/* Week label */}
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <span style={{
            background: `${weekColor}18`,
            color: weekColor,
            padding: '4px 12px',
            borderRadius: 99,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}>
            Week {weekNum} · {WEEK_NAMES[weekNum - 1]}
          </span>
        </div>

        {/* ── Concept ── */}
        <section id="concept" style={{ scrollMarginTop: 72, marginBottom: 28 }}>
          <h2 className="display" style={{
            fontSize: 24,
            fontWeight: 700,
            color: 'var(--navy)',
            fontFamily: 'var(--font-display)',
            marginBottom: 14,
            letterSpacing: '-0.02em',
            lineHeight: 1.25,
          }}>
            {lesson.title}
          </h2>
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: '20px 22px',
            fontSize: 15,
            lineHeight: 1.8,
            color: 'var(--text-muted)',
          }}>
            {lesson.concept}
          </div>
        </section>

        {/* ── Micro-Practice ── */}
        <section id="practice" style={{ scrollMarginTop: 72, marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: 'var(--gold-light)',
              color: 'var(--gold)',
              fontSize: 13,
              fontWeight: 700,
              flexShrink: 0,
            }}>
              ✎
            </span>
            <h2 className="display" style={{
              fontSize: 17,
              fontWeight: 700,
              color: 'var(--navy)',
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.01em',
            }}>
              Today's Micro-Practice
            </h2>
          </div>
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderLeft: '4px solid var(--gold)',
            borderRadius: '0 12px 12px 0',
            padding: '16px 20px',
            fontSize: 14,
            lineHeight: 1.8,
            color: 'var(--text-muted)',
          }}>
            {lesson.microPractice}
          </div>
        </section>

        {/* ── Pro Tip — featured above Practice ── */}
        <div style={{ marginBottom: 28 }}>
          <div className="pro-tip-card">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <span style={{ fontSize: 20, flexShrink: 0, marginTop: 1, color: 'var(--gold)' }} className="tip-star">★</span>
              <div>
                <p style={{ fontWeight: 700, fontSize: 13, color: 'var(--gold)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pro Tip</p>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: '#f5ead4' }}>{lesson.tip}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Reflection ── */}
        <section id="reflection" style={{ scrollMarginTop: 72, marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: 'var(--gold-light)',
              color: 'var(--gold)',
              fontSize: 13,
              fontWeight: 700,
              flexShrink: 0,
            }}>
              ✎
            </span>
            <h2 className="display" style={{
              fontSize: 17,
              fontWeight: 700,
              color: 'var(--navy)',
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.01em',
            }}>
              Reflection
            </h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
            {lesson.reflection}
          </p>
          <textarea
            value={reflection}
            onChange={e => setReflection(e.target.value)}
            placeholder="Write your thoughts here…"
            style={{
              width: '100%',
              minHeight: 100,
              padding: '14px 16px',
              border: '1.5px solid var(--border)',
              borderRadius: 10,
              fontSize: 14,
              lineHeight: 1.7,
              color: 'var(--text)',
              background: 'var(--surface)',
              fontFamily: 'var(--font-body)',
              resize: 'vertical',
              outline: 'none',
              boxSizing: 'border-box',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
            <button
              onClick={handleReflectionSave}
              style={{
                background: saved ? '#16a34a' : '#c4933f',
                color: saved ? 'white' : '#0f1f3d',
                padding: '8px 18px',
                borderRadius: 7,
                border: '1.5px solid #c4933f',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                transition: 'background 0.2s',
              }}
            >
              {saved ? '✓ Saved' : 'Save Reflection'}
            </button>
          </div>
        </section>

        {/* ── Actions ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button
            onClick={handlePracticeComplete}
            className={`practice-btn${practiceDone ? ' done' : ''}`}
            style={{
              width: '100%',
              padding: '14px 20px',
              borderRadius: 10,
              border: practiceDone ? '2px solid var(--gold)' : '2px solid var(--border)',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              background: practiceDone ? 'var(--gold-light)' : 'var(--surface)',
              color: practiceDone ? 'var(--gold)' : 'var(--text-muted)',
              transition: 'all 0.2s',
            }}
          >
            {practiceDone ? '✓ Practice Done' : 'Mark Practice as Done'}
          </button>

          <button
            onClick={handleMarkComplete}
            className={completed ? 'btn-done' : 'btn-todo'}
            style={{
              width: '100%',
              padding: '14px 20px',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              transition: 'all 0.2s',
            }}
          >
            {completed ? '✓ Day Complete' : 'Mark Day as Complete'}
          </button>
        </div>

        {/* ── Prev / Next ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
          {lesson.day > 1 ? (
            <Link href={`/dailyconvo/lesson/${lesson.day - 1}`} className="btn-outline" style={{ textDecoration: 'none', padding: '10px 20px', fontSize: 13 }}>
              ← Day {lesson.day - 1}
            </Link>
          ) : <span />}
          {lesson.day < totalDays ? (
            <Link href={`/dailyconvo/lesson/${lesson.day + 1}`} className="btn-gold" style={{ textDecoration: 'none', padding: '10px 20px', fontSize: 13 }}>
              Day {lesson.day + 1} →
            </Link>
          ) : <span />}
        </div>

        {/* ── Storage notice ── */}
        <div className="storage-notice">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/></svg>
          Your progress is saved locally in your browser — no account needed
        </div>

        {/* ── Feedback CTA (Day 30 only) ── */}
        {lesson.day === 30 && (
          <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border)', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 14 }}>
              You've completed all 30 days. We'd love to hear your experience.
            </p>
            <button
              onClick={() => { window.location.href = '/?feedback=1' }}
              style={{ background: 'var(--gold)', color: '#0f1f3d', padding: '11px 24px', borderRadius: 8, border: 'none', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-body)' }}
            >
              Share Your Feedback →
            </button>
          </div>
        )}

        {/* ── Personal Share Link ── */}
        <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
          {!shareLink ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', fontFamily: 'var(--font-body)', margin: 0 }}>
                Save your progress and continue on any device:
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="Your name"
                  value={shareName}
                  onChange={e => setShareName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleGetShareLink()}
                  style={{
                    flex: 1, minWidth: 140,
                    padding: '9px 12px',
                    borderRadius: 8,
                    border: '1.5px solid var(--border)',
                    fontSize: 13,
                    color: 'var(--text)',
                    background: 'var(--surface)',
                    fontFamily: 'var(--font-body)',
                    outline: 'none',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
                <button
                  onClick={handleGetShareLink}
                  disabled={!shareName.trim() || shareLoading}
                  style={{
                    padding: '9px 16px',
                    borderRadius: 8,
                    border: '1.5px solid var(--gold)',
                    background: shareName.trim() && !shareLoading ? 'var(--gold)' : 'var(--border)',
                    color: shareName.trim() && !shareLoading ? '#0f1f3d' : 'var(--text-faint)',
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: shareName.trim() && !shareLoading ? 'pointer' : 'not-allowed',
                    fontFamily: 'var(--font-body)',
                    transition: 'all 0.2s',
                  }}
                >
                  {shareLoading ? 'Generating…' : 'Get Personal Link'}
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', fontFamily: 'var(--font-body)', margin: 0 }}>
                Your personal link:
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input
                  type="text"
                  readOnly
                  value={shareLink}
                  style={{
                    flex: 1, minWidth: 0,
                    padding: '9px 12px',
                    borderRadius: '8px 0 0 8px',
                    border: '1.5px solid var(--border)',
                    borderRight: 'none',
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    background: 'var(--surface)',
                    fontFamily: 'var(--font-body)',
                    outline: 'none',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                />
                <button
                  onClick={handleCopyLink}
                  style={{
                    padding: '9px 16px',
                    borderRadius: '0 8px 8px 0',
                    border: '1.5px solid var(--gold)',
                    background: shareCopied ? 'var(--success)' : 'var(--gold)',
                    color: shareCopied ? 'white' : '#0f1f3d',
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: 'var(--font-body)',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {shareCopied ? '✓ Copied!' : 'Copy Link'}
                </button>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-faint)', fontFamily: 'var(--font-body)', margin: 0 }}>
                Bookmark this link to return. Share it to continue on another device.
              </p>
            </div>
          )}
        </div>

      </main>
    </div>
  )
}
