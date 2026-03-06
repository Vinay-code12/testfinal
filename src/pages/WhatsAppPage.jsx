import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'

const SOLUTIONS = [
  {
    title: 'WhatsApp Bulk Sender', emoji: '🌐', variant: 'success', cta: 'View Steps',
    desc: 'Send bulk WhatsApp messages safely using WhatsApp Web and a Chrome extension.',
    features: ['No API required', 'Works on WhatsApp Web', 'Interval-based safe sending'],
    badge: 'Free',
    badgeColor: '#3ecf8e',
  },
  {
    title: 'WhatsApp AI Agent', emoji: '🤖', variant: 'primary', cta: 'Get Started',
    desc: 'Automate WhatsApp conversations using official Meta APIs and AI.',
    features: ['Official Meta WhatsApp API', 'AI-powered auto replies', 'Scalable & business ready'],
    badge: 'Pro',
    badgeColor: 'var(--accent)',
  },
]

export default function WhatsAppPage() {
  return (
    <div className="content-inner animate-fade-in">
      <div style={{ marginBottom: 32 }}>
        <h1 className="page-title">WhatsApp Solutions</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          Choose the WhatsApp service that best fits your business needs.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20, maxWidth: 840 }}>
        {SOLUTIONS.map((s) => (
          <Card key={s.title} hover style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ height: 3, background: s.variant === 'primary' ? 'var(--accent-gradient)' : 'linear-gradient(135deg,#3ecf8e,#10b981)' }} />
            <div style={{ padding: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 16,
                  background: 'var(--surface-hover)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                }}>{s.emoji}</div>
                <span style={{
                  fontSize: 10.5, fontWeight: 700, padding: '3px 10px', borderRadius: 99,
                  background: `${s.badgeColor}18`, color: s.badgeColor,
                  border: `1px solid ${s.badgeColor}30`,
                  letterSpacing: '0.04em',
                }}>{s.badge}</span>
              </div>
              <div className="section-title" style={{ marginBottom: 8 }}>{s.title}</div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 18, lineHeight: 1.6 }}>{s.desc}</p>
              <ul style={{ paddingLeft: 0, marginBottom: 24, listStyle: 'none' }}>
                {s.features.map((f) => (
                  <li key={f} style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginBottom: 7, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: 'var(--success)', fontSize: 14 }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant={s.variant}>
                {s.cta}
                <Icon name="chevRight" size={13} />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
