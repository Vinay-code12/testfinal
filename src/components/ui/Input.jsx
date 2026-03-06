export function Input({ label, error, ...props }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label className="form-label">{label}</label>}
      <input
        className="app-input"
        style={error ? { borderColor: 'var(--danger)', boxShadow: '0 0 0 3px rgba(240,96,96,.1)' } : {}}
        {...props}
      />
      {error && (
        <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 5, display: 'flex', alignItems: 'center', gap: 4, fontWeight: 500 }}>
          <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </p>
      )}
    </div>
  )
}

export function Textarea({ label, error, ...props }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label className="form-label">{label}</label>}
      <textarea
        className="app-textarea"
        style={error ? { borderColor: 'var(--danger)', boxShadow: '0 0 0 3px rgba(240,96,96,.1)' } : {}}
        {...props}
      />
      {error && (
        <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 5, fontWeight: 500 }}>{error}</p>
      )}
    </div>
  )
}

export function Select({ label, children, error, ...props }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label className="form-label">{label}</label>}
      <div style={{ position: 'relative' }}>
        <select
          className="app-input"
          style={{
            appearance: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237b7f99' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 12px center',
            paddingRight: 36,
            ...(error ? { borderColor: 'var(--danger)' } : {}),
          }}
          {...props}
        >
          {children}
        </select>
      </div>
      {error && (
        <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 5, fontWeight: 500 }}>{error}</p>
      )}
    </div>
  )
}
