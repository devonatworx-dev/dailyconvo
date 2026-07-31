'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useTheme } from '../ThemeProvider'
import Nav from '../components/Nav'
import emailjs from '@emailjs/browser'

const COURSES = [
  {
    slug: 'executive-comm-skills',
    name: 'Executive Communication Skills',
    tagline: '30-Day Programme',
    duration: '30 days',
    level: 'All Levels',
    desc: 'Master the art of listening with intent, speaking with clarity, and managing difficult conversations. Built for professionals who want to lead more effectively.',
    color: '#1a4899',
    accent: '#c4933f',
    badge: 'Featured',
    lessons: 30,
    topics: ['Active Listening', 'Interruption Management', 'Empathy & Validation', 'Confident Speaking'],
    coming: false,
    href: '/dailyconvo',
  },
  {
    slug: 'executive-presence',
    name: 'Executive Presence',
    tagline: '14-Day Programme',
    duration: '14 days',
    level: 'Advanced',
    desc: 'Build the gravitas and clarity that makes people lean in when you speak. For leaders ready to elevate their impact.',
    color: '#5a2d82',
    accent: '#9b6dcc',
    badge: 'Coming Q3 2026',
    lessons: 14,
    topics: ['Body Language', 'Voice & Pace', 'Meeting Presence', 'Stakeholder Communication'],
    coming: true,
    href: '#',
  },
  {
    slug: 'difficult-conversations',
    name: 'Difficult Conversations',
    tagline: '10-Day Programme',
    duration: '10 days',
    level: 'Intermediate',
    desc: 'Navigate conflict with composure. Say what needs to be said without burning bridges or losing your authority.',
    color: '#8a4f10',
    accent: '#c4903f',
    badge: 'Coming Q4 2026',
    lessons: 10,
    topics: ['Conflict Frameworks', 'Difficult Feedback', 'Boundary Setting', 'De-escalation'],
    coming: true,
    href: '#',
  },
]

export default function CoursesPage() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const [showCorporateForm, setShowCorporateForm] = useState(false)
  const [corpForm, setCorpForm] = useState({ name: '', email: '', phone: '', preferredContact: 'email', company: '', teamSize: '', message: '', answer: '', marketingConsent: false })
  const [corpSubmitted, setCorpSubmitted] = useState(false)
  const [mathA] = useState(() => Math.floor(Math.random() * 8) + 2)
  const [mathB] = useState(() => Math.floor(Math.random() * 8) + 2)

  const handleCorporateSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (parseInt(corpForm.answer) !== mathA + mathB) {
      alert(`Incorrect answer. Please try again.`)
      return
    }
    const btn = document.getElementById('corp-submit-btn') as HTMLButtonElement
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…' }
    emailjs.sendForm(
      'service_cxlz3qw',
      'template_0rdhyhs',
      e.target as HTMLFormElement,
      'cVmlavXeNaxzZvxmT'
    ).then(() => {
      setCorpSubmitted(true)
      setTimeout(() => {
        setCorpSubmitted(false)
        setCorpForm({ name: '', email: '', phone: '', preferredContact: 'email', company: '', teamSize: '', message: '', answer: '', marketingConsent: false })
        setShowCorporateForm(false)
        if (btn) { btn.disabled = false; btn.textContent = 'Send Enquiry' }
      }, 3500)
    }).catch(() => {
      alert('Something went wrong. Please try again or email us directly.')
      if (btn) { btn.disabled = false; btn.textContent = 'Send Enquiry' }
    })
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: 8,
    border: '1.5px solid var(--border)',
    background: 'var(--surface)',
    color: 'var(--text)',
    fontSize: 14,
    fontFamily: 'var(--font-body)',
    outline: 'none',
    boxSizing: 'border-box',
  }

  if (!mounted) return <div style={{ minHeight: '100vh', background: 'var(--cream)' }} />

  return (
    <>
      <Nav />
      <div style={{ background: 'var(--cream)', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '60px 32px 52px',
        textAlign: 'center',
      }}>
        <p className="label mb-3" style={{ color: 'var(--gold)' }}>Course Catalogue</p>
        <h1 className="display" style={{
          fontSize: 'clamp(30px, 5vw, 44px)',
          fontWeight: 700,
          color: 'var(--navy)',
          fontFamily: 'var(--font-display)',
          letterSpacing: '-0.02em',
          marginBottom: 16,
          lineHeight: 1.2,
        }}>
          Structured programmes for professional growth
        </h1>
        <p style={{
          color: 'var(--text-muted)',
          fontSize: 16,
          maxWidth: 520,
          margin: '0 auto',
          lineHeight: 1.7,
        }}>
          Each course is designed to deliver measurable skill improvement in five minutes a day. No long videos. No assignments. Just structured practice.
        </p>
      </div>

      {/* Course cards */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '52px 32px', display: 'flex', flexDirection: 'column', gap: 32 }}>

        {COURSES.map(course => (
          <div key={course.slug} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: 'var(--shadow)',
            opacity: course.coming ? 0.75 : 1,
          }}>
            <div style={{
              padding: '36px 40px',
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: 32,
              alignItems: 'start',
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <span style={{
                    background: `${course.accent}18`,
                    color: course.accent,
                    padding: '3px 10px',
                    borderRadius: 99,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}>
                    {course.badge}
                  </span>
                  <span className="label" style={{ color: 'var(--text-faint)' }}>{course.level}</span>
                </div>

                <h2 className="display" style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: 'var(--navy)',
                  fontFamily: 'var(--font-display)',
                  marginBottom: 6,
                  lineHeight: 1.2,
                }}>
                  {course.name}
                </h2>
                <p className="label mb-3" style={{ color: 'var(--gold)' }}>{course.tagline} · {course.duration}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7, maxWidth: 500, marginBottom: 20 }}>
                  {course.desc}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {course.topics.map(t => (
                    <span key={t} style={{
                      background: `${course.color}12`,
                      color: course.color,
                      padding: '4px 10px',
                      borderRadius: 99,
                      fontSize: 11,
                      fontWeight: 600,
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, minWidth: 120 }}>
                <p className="display" style={{
                  fontSize: 44,
                  fontWeight: 700,
                  color: course.accent,
                  fontFamily: 'var(--font-display)',
                  lineHeight: 1,
                }}>
                  {course.lessons}
                </p>
                <p className="label" style={{ color: 'var(--text-faint)' }}>lessons</p>

                {course.coming ? (
                  <button
                    disabled
                    style={{
                      marginTop: 8,
                      background: 'var(--border)',
                      color: 'var(--text-faint)',
                      padding: '10px 20px',
                      borderRadius: 8,
                      border: 'none',
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: 'not-allowed',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    Coming Soon
                  </button>
                ) : (
                  <Link href={course.href} style={{ textDecoration: 'none', marginTop: 8 }}>
                    <button className="btn-gold" style={{ padding: '10px 20px', fontSize: 13 }}>
                      Start Free →
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        padding: '60px 32px',
        textAlign: 'center',
      }}>
        <p className="display" style={{
          fontSize: 22,
          fontWeight: 700,
          color: 'var(--navy)',
          fontFamily: 'var(--font-display)',
          marginBottom: 12,
        }}>
          Want a custom course for your team?
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.6 }}>
          Corporate licenses and custom curricula available for teams of 10 or more.
        </p>
        <button
          onClick={() => setShowCorporateForm(true)}
          style={{
            background: '#0f1f3d',
            color: 'white',
            padding: '12px 28px',
            borderRadius: 8,
            border: 'none',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
          }}
        >
          Enquire About Corporate Access
        </button>

        {/* ── Corporate Enquiry Modal ── */}
        {showCorporateForm && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 999,
            padding: '0 16px',
          }}>
            <div style={{
              background: 'var(--surface)',
              borderRadius: 16,
              padding: '40px 36px',
              maxWidth: 520,
              width: '100%',
              position: 'relative',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            }}>
              <button
                onClick={() => setShowCorporateForm(false)}
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 20,
                  background: 'none',
                  border: 'none',
                  fontSize: 24,
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  lineHeight: 1,
                }}
              >
                ×
              </button>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 22,
                fontWeight: 700,
                color: 'var(--navy)',
                marginBottom: 6,
              }}>
                Corporate Enquiry
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.5 }}>
                Tell us about your team and we'll be in touch within 24 hours.
              </p>

              <form onSubmit={handleCorporateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input
                    required
                    placeholder="Your name *"
                    name="from_name"
                    value={corpForm.name}
                    onChange={e => setCorpForm(f => ({ ...f, name: e.target.value }))}
                    style={inputStyle}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Work email *"
                    name="from_email"
                    value={corpForm.email}
                    onChange={e => setCorpForm(f => ({ ...f, email: e.target.value }))}
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input
                    type="tel"
                    placeholder="Phone (optional)"
                    name="phone"
                    value={corpForm.phone}
                    onChange={e => setCorpForm(f => ({ ...f, phone: e.target.value }))}
                    style={inputStyle}
                  />
                  <select
                    name="preferred_contact"
                    value={corpForm.preferredContact}
                    onChange={e => setCorpForm(f => ({ ...f, preferredContact: e.target.value }))}
                    style={{ ...inputStyle, color: corpForm.preferredContact ? 'var(--text)' : '#aaa' }}
                  >
                    <option value="email">Preferred: Email</option>
                    <option value="phone">Preferred: Phone</option>
                    <option value="either">Either</option>
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input
                    placeholder="Company"
                    name="company"
                    value={corpForm.company}
                    onChange={e => setCorpForm(f => ({ ...f, company: e.target.value }))}
                    style={inputStyle}
                  />
                  <select
                    name="team_size"
                    onChange={e => setCorpForm(f => ({ ...f, teamSize: e.target.value }))}
                    style={{ ...inputStyle, color: corpForm.teamSize ? 'var(--text)' : '#aaa' }}
                  >
                    <option value="">Team size</option>
                    <option value="10-25">10–25</option>
                    <option value="26-50">26–50</option>
                    <option value="51-100">51–100</option>
                    <option value="100+">100+</option>
                  </select>
                </div>
                <textarea
                  placeholder="What would you like to achieve? (optional)"
                  name="message"
                  rows={3}
                  value={corpForm.message}
                  onChange={e => setCorpForm(f => ({ ...f, message: e.target.value }))}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  <input
                    type="checkbox"
                    name="marketing_consent"
                    checked={corpForm.marketingConsent}
                    onChange={e => setCorpForm(f => ({ ...f, marketingConsent: e.target.checked }))}
                    style={{ marginTop: 3, accentColor: 'var(--gold)', width: 16, height: 16, cursor: 'pointer', flexShrink: 0 }}
                  />
                  <span>
                    I agree to receive communications from DailyConvo about programmes, updates and offers. I can unsubscribe at any time.
                  </span>
                </label>
                <div style={{
                  background: 'var(--gold-light)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}>
                  <span style={{ fontSize: 14, color: 'var(--text-muted)', flex: 1 }}>
                    What is <strong>{mathA} + {mathB}</strong>? <span style={{ color: '#c00' }}>*</span>
                  </span>
                  <input
                    required
                    type="number"
                    inputMode="numeric"
                    placeholder="Answer"
                    value={corpForm.answer}
                    onChange={e => setCorpForm(f => ({ ...f, answer: e.target.value }))}
                    style={{
                      ...inputStyle,
                      width: 80,
                      textAlign: 'center',
                      padding: '6px 10px',
                    }}
                  />
                </div>
                {corpSubmitted ? (
                  <div style={{
                    background: '#eaf4ee',
                    border: '1px solid #2a6049',
                    borderRadius: 8,
                    padding: '14px 16px',
                    color: '#2a6049',
                    fontSize: 14,
                    fontWeight: 600,
                    textAlign: 'center',
                  }}>
                    Thanks — we'll be in touch within 24 hours.
                  </div>
                ) : (
                  <button
                    type="submit"
                    id="corp-submit-btn"
                    style={{
                      background: 'var(--gold)',
                      color: 'white',
                      border: 'none',
                      borderRadius: 8,
                      padding: '13px 24px',
                      fontSize: 15,
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    Send Enquiry
                  </button>
                )}
              </form>
            </div>
          </div>
        )}
      </div>

    </div>
    </>
  )
}
