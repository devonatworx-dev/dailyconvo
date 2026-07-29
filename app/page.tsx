'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from './ThemeProvider'
import Nav from './components/Nav'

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

const TESTIMONIALS = [
  {
    quote: 'I started Day 1 thinking I was a good listener. I was wrong. This programme changed how I show up in every conversation.',
    name: 'Marcus T.',
    role: 'VP of Operations',
  },
  {
    quote: 'The format is perfect for a busy executive. Five minutes a day, no excuses. The reflection prompts are genuinely thought-provoking.',
    name: 'Sarah K.',
    role: 'Managing Director',
  },
  {
    quote: 'I recommended this to my entire leadership team. The section on interruption was a wake-up call for everyone on the floor.',
    name: 'James R.',
    role: 'CTO',
  },
]

export default function HomePage() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }} />
  )

  return (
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
            <Link href="/dailyconvo" style={{ textDecoration: 'none' }}>
              <button className="btn-gold" style={{ width: '100%', padding: '14px 28px', fontSize: 15 }}>
                Begin Day 1 — It's Free →
              </button>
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

      {/* ── Testimonials ── */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 32px' }}>
        <p className="label mb-3" style={{ textAlign: 'center', color: 'var(--gold)' }}>What professionals say</p>
        <h2 className="display" style={{
          textAlign: 'center',
          fontSize: 32,
          fontWeight: 700,
          color: 'var(--navy)',
          fontFamily: 'var(--font-display)',
          marginBottom: 52,
          letterSpacing: '-0.02em',
        }}>
          Built for people who lead
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: '28px 28px 24px',
              boxShadow: 'var(--shadow)',
            }}>
              <p style={{ color: 'var(--gold)', fontSize: 22, marginBottom: 12, lineHeight: 1 }}>"</p>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.75, fontStyle: 'italic', marginBottom: 20 }}>
                {t.quote}
              </p>
              <p style={{ fontWeight: 700, color: 'var(--navy)', fontSize: 14 }}>{t.name}</p>
              <p className="label" style={{ color: 'var(--text-faint)', marginTop: 2 }}>{t.role}</p>
            </div>
          ))}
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

    </div>
  )
}
