'use client'
import { useState, useEffect, FormEvent } from 'react'
import Link from 'next/link'
import { useTheme } from './ThemeProvider'
import Nav from './components/Nav'
import emailjs from '@emailjs/browser'

const FEATURED_COURSE = {
  slug: 'executive-comm-skills',
  name: 'Executive Communication',
  tagline: '30-Day Communication Skills Programme',
  desc: 'A structured daily practice for professionals who want to listen with intent, speak with clarity, and lead with confidence.',
  duration: '30 days',
  level: 'Professional',
  lessons: 30,
  color: '#1a4899',
  accent: '#c4933f',
  badge: 'Featured',
  features: [
    'One 5-minute lesson per day',
    'Practical micro-exercises',
    'Written reflections',
    'Progress bookmarking',
    'Dark & light mode',
  ],
}

const OTHER_COURSES = [
  {
    name: 'Executive Presence',
    tagline: '14-Day Programme',
    desc: 'Build the gravitas and clarity that makes people lean in when you speak.',
    duration: '14 days',
    level: 'Advanced',
    color: '#5a2d82',
    coming: true,
  },
  {
    name: 'Difficult Conversations',
    tagline: '10-Day Programme',
    desc: 'Navigate conflict with composure. Say what needs to be said without burning bridges.',
    duration: '10 days',
    level: 'Intermediate',
    color: '#8a4f10',
    coming: true,
  },
]

const STEPS = [
  {
    num: '01',
    title: 'Choose your course',
    desc: 'Pick the programme that fits your growth area — from communication to leadership.',
  },
  {
    num: '02',
    title: 'Five minutes a day',
    desc: 'Each day delivers one concept, one practice, and one reflection. No long videos. No homework.',
  },
  {
    num: '03',
    title: 'Track and return',
    desc: 'Your progress saves automatically. Get your personal link and pick up exactly where you left off.',
  },
]

export default function HomePage() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [feedbackSent, setFeedbackSent] = useState(false)
  const [feedbackRating, setFeedbackRating] = useState(0)
  const [feedbackText, setFeedbackText] = useState('')
  const [feedbackName, setFeedbackName] = useState('')
  const [feedbackEmail, setFeedbackEmail] = useState('')
  const [feedbackContactEmail, setFeedbackContactEmail] = useState('')
  const [feedbackConsent, setFeedbackConsent] = useState(false)
  const [feedbackLoading, setFeedbackLoading] = useState(false)
  const [feedbackError, setFeedbackError] = useState('')
  const [feedbackMathA, setFeedbackMathA] = useState(() => Math.floor(Math.random() * 8) + 2)
  const [feedbackMathB, setFeedbackMathB] = useState(() => Math.floor(Math.random() * 8) + 2)
  const [feedbackAnswer, setFeedbackAnswer] = useState('')

  useEffect(() => setMounted(true), [])

  // Auto-open feedback modal when arriving from Day 30 via ?feedback=1
  useEffect(() => {
    if (!mounted) return
    if (new URLSearchParams(window.location.search).get('feedback') === '1') {
      resetFeedbackForm()
      setFeedbackOpen(true)
    }
  }, [mounted])

  if (!mounted) return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }} />
  )

  const resetFeedbackForm = () => {
    setFeedbackSent(false); setFeedbackRating(0); setFeedbackText('')
    setFeedbackName(''); setFeedbackEmail(''); setFeedbackContactEmail('')
    setFeedbackConsent(false); setFeedbackError(''); setFeedbackAnswer('')
    setFeedbackMathA(Math.floor(Math.random() * 8) + 2)
    setFeedbackMathB(Math.floor(Math.random() * 8) + 2)
  }

  const openFeedbackModal = () => { resetFeedbackForm(); setFeedbackOpen(true) }

  const handleFeedbackSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFeedbackError('')
    if (parseInt(feedbackAnswer) !== feedbackMathA + feedbackMathB) { setFeedbackError('Incorrect answer. Please try again.'); return }
    if (!feedbackConsent) { setFeedbackError('Please agree to the consent checkbox to submit.'); return }
    setFeedbackLoading(true)
    try {
      await emailjs.send('service_cxlz3qw', 'template_b0v8g0v',
        { from_name: feedbackName, from_email: feedbackEmail, contact_email: feedbackContactEmail || 'Not provided', message: feedbackText, rating: feedbackRating, consent: feedbackConsent ? 'Yes' : 'No' },
        'cVmlavXeNaxzZvxmT')
      setFeedbackSent(true)
      setTimeout(() => { setFeedbackOpen(false); resetFeedbackForm() }, 3000)
    } catch { setFeedbackError('Something went wrong. Please try again.') }
    finally { setFeedbackLoading(false) }
  }

  return (
    <>
    <div style={{ background: 'var(--cream)' }}>

      {/* ── Nav (inside the main container) ── */}
      <Nav />
      <section style={{
        maxWidth: 1100,
        margin: '0 auto',
        padding: '80px 32px 64px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 64,
        alignItems: 'center',
      }}>
        <div>
          <p className="label mb-4" style={{ color: 'var(--gold)' }}>DailyConvo — Executive Coaching Platform</p>
          <h1 className="display" style={{
            fontSize: 'clamp(36px, 5vw, 54px)',
            fontWeight: 700,
            color: 'var(--navy)',
            fontFamily: 'var(--font-display)',
            lineHeight: 1.15,
            marginBottom: 20,
            letterSpacing: '-0.02em',
          }}>
            Five minutes a day.<br />
            <span style={{ color: 'var(--gold)' }}>Clearer conversations.</span><br />
            Lasting confidence.
          </h1>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: 17,
            lineHeight: 1.75,
            marginBottom: 36,
            maxWidth: 460,
          }}>
            A curated daily programme for professionals who want to communicate with more clarity, listen with more intent, and lead with more presence.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/dailyconvo" style={{ textDecoration: 'none' }}>
              <button className="btn-gold" style={{ padding: '14px 32px', fontSize: 15 }}>
                Start Day 1 Free →
              </button>
            </Link>
            <Link href="/courses" style={{ textDecoration: 'none' }}>
              <button className="btn-outline" style={{ padding: '13px 28px', fontSize: 14 }}>
                Browse Courses
              </button>
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img
            src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
            alt="DailyConvo"
            style={{
              width: '100%',
              maxWidth: 440,
              height: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 20px 60px rgba(15,31,61,0.12))',
            }}
          />
        </div>
      </section>

      {/* ── How it works ── */}
      <section style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '72px 32px',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p className="label mb-3" style={{ textAlign: 'center', color: 'var(--gold)' }}>How it works</p>
          <h2 className="display" style={{
            textAlign: 'center',
            fontSize: 32,
            fontWeight: 700,
            color: 'var(--navy)',
            fontFamily: 'var(--font-display)',
            marginBottom: 56,
            letterSpacing: '-0.02em',
          }}>
            Simple. Structured. No excuses.
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 40,
          }}>
            {STEPS.map(step => (
              <div key={step.num}>
                <p className="display" style={{
                  fontSize: 48,
                  fontWeight: 700,
                  color: 'var(--gold)',
                  fontFamily: 'var(--font-display)',
                  marginBottom: 16,
                  lineHeight: 1,
                  opacity: 0.35,
                }}>{step.num}</p>
                <h3 style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: 'var(--navy)',
                  marginBottom: 10,
                  fontFamily: 'var(--font-display)',
                }}>{step.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured course ── */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 32px' }}>
        <p className="label mb-3" style={{ color: 'var(--gold)' }}>Featured Programme</p>
        <h2 className="display" style={{
          fontSize: 32,
          fontWeight: 700,
          color: 'var(--navy)',
          fontFamily: 'var(--font-display)',
          marginBottom: 40,
          letterSpacing: '-0.02em',
        }}>
          Executive Communication Skills
        </h2>

        <div style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          boxShadow: 'var(--shadow)',
        }}>
          {/* Left: info */}
          <div style={{ padding: '40px 44px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <span style={{
                background: FEATURED_COURSE.accent,
                color: 'white',
                padding: '4px 12px',
                borderRadius: 99,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}>
                {FEATURED_COURSE.badge}
              </span>
              <span style={{ color: 'var(--text-faint)', fontSize: 12 }}>{FEATURED_COURSE.level}</span>
            </div>
            <h3 className="display" style={{
              fontSize: 26,
              fontWeight: 700,
              color: 'var(--navy)',
              fontFamily: 'var(--font-display)',
              marginBottom: 12,
              lineHeight: 1.2,
            }}>
              {FEATURED_COURSE.name}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7, marginBottom: 28 }}>
              {FEATURED_COURSE.desc}
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {FEATURED_COURSE.features.map(f => (
                <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-muted)', fontSize: 14 }}>
                  <span style={{ color: 'var(--gold)', fontSize: 14 }}>✓</span> {f}
                </li>
              ))}
            </ul>
              <Link href="/dailyconvo" className="btn-gold" style={{ display: 'block', width: '100%', padding: '14px 28px', fontSize: 15, textAlign: 'center' }}>
                Begin Day 1 — It's Free →
              </Link>
          </div>

          {/* Right: visual */}
          <div style={{
            background: `linear-gradient(135deg, ${FEATURED_COURSE.color}12 0%, ${FEATURED_COURSE.accent}18 100%)`,
            borderLeft: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 40,
            gap: 20,
          }}>
            <img
              src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
              alt="DailyConvo"
              style={{ width: 240, height: 'auto', objectFit: 'contain', opacity: 0.9 }}
            />
            <div style={{ textAlign: 'center' }}>
              <p className="display" style={{
                fontSize: 52,
                fontWeight: 700,
                color: FEATURED_COURSE.accent,
                fontFamily: 'var(--font-display)',
                lineHeight: 1,
              }}>
                {FEATURED_COURSE.lessons}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>days of structured practice</p>
            </div>
            <div style={{ display: 'flex', gap: 24 }}>
              {[
                { label: 'Weeks', val: '4' },
                { label: 'Lessons', val: '30' },
                { label: 'Format', val: 'Daily' },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy)' }}>{s.val}</p>
                  <p className="label" style={{ color: 'var(--text-faint)' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Other courses ── */}
      <section style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        padding: '72px 32px',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p className="label mb-3" style={{ color: 'var(--gold)' }}>Coming Soon</p>
          <h2 className="display" style={{
            fontSize: 32,
            fontWeight: 700,
            color: 'var(--navy)',
            fontFamily: 'var(--font-display)',
            marginBottom: 40,
            letterSpacing: '-0.02em',
          }}>
            More courses in development
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
            {OTHER_COURSES.map(course => (
              <div key={course.name} style={{
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '28px 32px',
                background: 'var(--cream)',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{ position: 'absolute', top: 0, right: 0, width: 120, height: 120, background: `${course.color}10`, borderRadius: '0 0 0 120px' }} />
                <span style={{
                  background: `${course.color}18`,
                  color: course.color,
                  padding: '3px 10px',
                  borderRadius: 99,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  marginBottom: 12,
                }}>
                  Coming {course.duration}
                </span>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy)', fontFamily: 'var(--font-display)', marginBottom: 8 }}>{course.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.65, marginBottom: 16 }}>{course.desc}</p>
                <p className="label" style={{ color: 'var(--text-faint)' }}>{course.level} · {course.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Social Proof ── */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 32px' }}>
        <p className="label mb-3" style={{ textAlign: 'center', color: 'var(--gold)' }}>Join professionals on the waitlist</p>
        <h2 className="display" style={{
          textAlign: 'center',
          fontSize: 32,
          fontWeight: 700,
          color: 'var(--navy)',
          fontFamily: 'var(--font-display)',
          marginBottom: 16,
          letterSpacing: '-0.02em',
        }}>
          Try it. Day 1 is free.
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 16, marginBottom: 40, maxWidth: 480, margin: '0 auto 40px' }}>
          No account needed. No credit card. Five minutes to your first lesson.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Link href="/dailyconvo" style={{ textDecoration: 'none' }}>
            <button style={{ background: 'var(--gold)', color: '#0f1f3d', padding: '13px 28px', borderRadius: 8, border: 'none', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-body)' }}>Begin Day 1 Free →</button>
          </Link>
          <button
            onClick={openFeedbackModal}
            style={{ background: 'var(--surface)', color: 'var(--text-muted)', padding: '13px 28px', borderRadius: 8, border: '1.5px solid var(--border)', fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-body)' }}
          >Share Feedback</button>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        background: '#0f1f3d',
        padding: '80px 32px',
        textAlign: 'center',
      }}>
        <p className="display" style={{
          fontSize: 'clamp(28px, 4vw, 42px)',
          fontWeight: 700,
          color: 'white',
          fontFamily: 'var(--font-display)',
          marginBottom: 16,
          letterSpacing: '-0.02em',
          lineHeight: 1.2,
        }}>
          Day 1 is free. Start now.
        </p>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, marginBottom: 36, maxWidth: 480, margin: '0 auto 36px' }}>
          No account needed. No credit card. Five minutes to your first lesson.
        </p>
        <Link href="/dailyconvo" style={{ textDecoration: 'none' }}>
          <button style={{
            background: 'var(--gold)',
            color: 'white',
            fontWeight: 700,
            fontSize: 16,
            padding: '16px 40px',
            borderRadius: 8,
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            boxShadow: '0 4px 16px rgba(196,147,63,0.35)',
          }}>
            Begin Your Journey →
          </button>
        </Link>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        padding: '40px 32px',
      }}>
        <div style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 20,
        }}>
          <div>
            <img
              src={theme === 'dark' ? '/logo-dark.png' : '/logo-new.png'}
              alt="DailyConvo"
              style={{ height: 28, width: 'auto', objectFit: 'contain', marginBottom: 8 }}
            />
            <p className="display" style={{ color: 'var(--text-faint)', fontSize: 13, fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>
              Clarity of thought. Confidence of voice.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 32 }}>
            {['Courses', 'DailyConvo', 'About'].map(link => (
              <Link
                key={link}
                href={link === 'Courses' ? '/courses' : link === 'DailyConvo' ? '/dailyconvo' : '/#about'}
                style={{ color: 'var(--text-faint)', fontSize: 13, textDecoration: 'none', fontWeight: 500 }}
              >
                {link}
              </Link>
            ))}
          </div>
          <p className="label">DailyConvo © 2026</p>
        </div>
      </footer>

      {feedbackOpen && (
        <div
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 999, padding: '0 16px',
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setFeedbackOpen(false) }}
        >
          <div style={{
            background: 'var(--surface)',
            borderRadius: 16, padding: '40px 36px',
            maxWidth: 480, width: '100%', position: 'relative',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}>
            <button
              onClick={() => setFeedbackOpen(false)}
              style={{ position: 'absolute', top: 16, right: 20, background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: 'var(--text-muted)', lineHeight: 1 }}
            >×</button>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>Share your experience</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 24, lineHeight: 1.5 }}>
              Have you completed any days? We'd love to hear what worked — or what didn't.
            </p>
            {feedbackSent ? (
              <div style={{ background: '#eaf4ee', border: '1px solid #2a6049', borderRadius: 8, padding: '16px', color: '#2a6049', fontSize: 14, fontWeight: 600, textAlign: 'center' }}>
                Thanks! Your feedback helps us improve.
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* Star rating */}
                <div style={{ display: 'flex', gap: 6 }}>
                  {[1, 2, 3, 4, 5].map(s => (
                    <button key={s} type="button" onClick={() => setFeedbackRating(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 28, color: s <= feedbackRating ? 'var(--gold)' : 'var(--border)', padding: 0, lineHeight: 1 }}>★</button>
                  ))}
                  <span style={{ fontSize: 13, color: 'var(--text-faint)', alignSelf: 'center', marginLeft: 4 }}>
                    {feedbackRating ? ['', 'Frustrating', 'Needs work', 'Okay', 'Good', 'Excellent'][feedbackRating] : ''}
                  </span>
                </div>
                {/* Name + email */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <input required placeholder="Your name *" value={feedbackName} onChange={e => setFeedbackName(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: '1.5px solid var(--border)', fontSize: 13, color: 'var(--text)', background: 'var(--surface)', fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box' }} />
                  <input required type="email" placeholder="Your email *" value={feedbackEmail} onChange={e => setFeedbackEmail(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: '1.5px solid var(--border)', fontSize: 13, color: 'var(--text)', background: 'var(--surface)', fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box' }} />
                </div>
                {/* Optional contact email */}
                <input type="email" placeholder="Email for us to contact you back (optional)" value={feedbackContactEmail} onChange={e => setFeedbackContactEmail(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: '1.5px solid var(--border)', fontSize: 13, color: 'var(--text)', background: 'var(--surface)', fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box' }} />
                {/* Comments */}
                <textarea
                  placeholder="Tell us what you think…"
                  rows={4}
                  value={feedbackText}
                  onChange={e => setFeedbackText(e.target.value)}
                  style={{ padding: '9px 12px', borderRadius: 8, border: '1.5px solid var(--border)', fontSize: 13, color: 'var(--text)', background: 'var(--surface)', fontFamily: 'var(--font-body)', outline: 'none', resize: 'vertical', boxSizing: 'border-box', lineHeight: 1.6 }}
                />
                {/* Consent */}
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  <input
                    type="checkbox"
                    checked={feedbackConsent}
                    onChange={e => setFeedbackConsent(e.target.checked)}
                    style={{ marginTop: 3, accentColor: 'var(--gold)', width: 16, height: 16, cursor: 'pointer', flexShrink: 0 }}
                  />
                  <span>I agree to share this feedback with DailyConvo. My name and email will be included.</span>
                </label>
                {/* Math CAPTCHA */}
                <div style={{ background: 'var(--gold-light)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)', flex: 1 }}>What is {feedbackMathA} + {feedbackMathB}? <span style={{ color: '#c00' }}>*</span></span>
                  <input
                    required
                    type="number"
                    inputMode="numeric"
                    placeholder="?"
                    value={feedbackAnswer}
                    onChange={e => setFeedbackAnswer(e.target.value)}
                    style={{ width: 64, padding: '6px 10px', borderRadius: 8, border: '1.5px solid var(--border)', fontSize: 14, textAlign: 'center', color: 'var(--text)', background: 'var(--surface)', fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box' }}
                  />
                </div>
                {/* Error */}
                {feedbackError && (
                  <p style={{ color: '#c00', fontSize: 13, textAlign: 'center', margin: 0 }}>{feedbackError}</p>
                )}
                <button
                  type="submit"
                  disabled={!feedbackRating || !feedbackConsent || feedbackLoading}
                  style={{
                    background: feedbackRating && !feedbackLoading ? 'var(--gold)' : 'var(--border)',
                    color: feedbackRating && !feedbackLoading ? '#0f1f3d' : 'var(--text-faint)',
                    padding: '12px 20px', borderRadius: 8, border: 'none',
                    fontSize: 14, fontWeight: 700, cursor: feedbackRating && !feedbackLoading ? 'pointer' : 'not-allowed',
                    fontFamily: 'var(--font-body)', transition: 'background 0.2s',
                  }}
                >
                  {feedbackLoading ? 'Sending…' : 'Send Feedback'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
    </>
  )
}
