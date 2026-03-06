export default function Toggle({ on, onChange }) {
  return (
    <button
      type="button"
      className="toggle-track"
      style={{
        background: on
          ? 'linear-gradient(135deg,#7c82f5,#9b5de5)'
          : 'var(--border)',
      }}
      onClick={() => onChange(!on)}
      aria-checked={on}
      role="switch"
    >
      <div className="toggle-thumb" style={{ left: on ? 21 : 3 }} />
    </button>
  )
}
