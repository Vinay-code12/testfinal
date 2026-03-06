import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { INTEGRATIONS } from '../lib/data'

export default function IntegrationsPage() {
  return (
    <div className="content-inner animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: 36, textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--accent-light)', border: '1px solid rgba(124,130,245,.2)', borderRadius: 99, padding: '4px 14px', marginBottom: 14 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Integrations</span>
        </div>
        <h1 className="gradient-text" style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.05em', margin: '0 0 8px' }}>
          Powerful Integrations
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 440, margin: '0 auto', lineHeight: 1.6 }}>
          Connect MAVRIQ with your existing tools and automate everything.
        </p>
      </div>

      <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(175px,1fr))', gap: 16, maxWidth: 960, margin: '0 auto' }}>
        {INTEGRATIONS.map((int) => (
          <Card
            key={int.name}
            hover
            className="animate-slide-up"
            style={{ padding: '26px 20px', textAlign: 'center', cursor: 'pointer' }}
          >
            <div style={{
              width: 56, height: 56, borderRadius: 16, margin: '0 auto 14px',
              background: 'var(--surface-hover)',
              border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 26,
            }}>{int.emoji}</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text)', marginBottom: 6, letterSpacing: '-0.02em' }}>{int.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 14 }}>{int.desc}</div>
            <button className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center', fontSize: 11 }}>
              Connect
            </button>
          </Card>
        ))}
      </div>
    </div>
  )
}
