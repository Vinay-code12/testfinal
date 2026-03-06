export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '14px 32px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      flexWrap: 'wrap', gap: 8,
    }}>
      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        © 2026{' '}
        <a href="https://mavriq.co.in" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
          Mavriq AI
        </a>
        {' '}· All rights reserved
      </span>
      <div style={{ display: 'flex', gap: 20 }}>
        {['About', 'Support', 'Contact Us'].map((l) => (
          <span key={l} style={{
            fontSize: 12, color: 'var(--text-muted)', cursor: 'pointer',
            fontWeight: 500, transition: 'color .15s',
          }}
            onMouseEnter={e => e.target.style.color = 'var(--text)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
          >
            {l}
          </span>
        ))}
      </div>
    </footer>
  )
}
