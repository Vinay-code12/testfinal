export default function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div
        className="logo-gradient"
        style={{
          width: 34, height: 34, borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 900, fontSize: 16, flexShrink: 0,
          letterSpacing: '-0.06em',
          boxShadow: '0 2px 12px rgba(124,130,245,.4)',
        }}
      >
        M
      </div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.05em', lineHeight: 1 }}>
          MAVRIQ <span className="gradient-text">AI</span>
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2, letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 600 }}>
          Dashboard
        </div>
      </div>
    </div>
  )
}
