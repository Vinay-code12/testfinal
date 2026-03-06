import Icon from './Icon'

export default function StatCard({ iconName, label, value, color = '#7c82f5', trend }) {
  return (
    <div className="stat-card" style={{ cursor: 'default' }}>
      <div
        className="stat-icon"
        style={{
          background: `${color}18`,
          color,
          border: `1px solid ${color}22`,
        }}
      >
        <Icon name={iconName} size={20} strokeWidth={1.9} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6 }}>
          {label}
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--text)', lineHeight: 1, letterSpacing: '-0.04em' }}>
          {value}
        </div>
      </div>
    </div>
  )
}
