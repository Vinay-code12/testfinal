import { useState } from 'react'
import { Icon } from '../ui'

export default function Navbar({ dark, toggleTheme, onHamburger, sidebarOffset }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [search, setSearch] = useState('')

  return (
    <header
      className="navbar"
      style={{
        left: sidebarOffset,
        transition: 'left .28s cubic-bezier(.4,0,.2,1)',
      }}
    >
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          className="btn btn-ghost btn-icon"
          onClick={onHamburger}
          aria-label="Toggle sidebar"
        >
          <Icon name="menu" size={17} />
        </button>

        <div className="search-wrap" style={{ display: 'flex', alignItems: 'center' }}>
          <span className="search-icon">
            <Icon name="search" size={14} />
          </span>
          <input
            className="app-input"
            style={{ width: 220, paddingLeft: 34, fontSize: 13, height: 36 }}
            placeholder="Search agents, calls…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>

        {/* Theme toggle */}
        <button
          className="btn btn-ghost btn-sm"
          onClick={toggleTheme}
          style={{ display: 'flex', alignItems: 'center', gap: 5, height: 34 }}
        >
          <Icon name={dark ? 'sun' : 'moon'} size={14} />
          <span style={{ fontSize: 12.5 }}>{dark ? 'Light' : 'Dark'}</span>
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            className="btn btn-ghost btn-icon"
            onClick={() => setNotifOpen((v) => !v)}
            style={{ position: 'relative' }}
          >
            <Icon name="bell" size={16} />
            <span className="notif-dot" />
          </button>

          {notifOpen && (
            <>
              {/* Click-away backdrop */}
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 150 }}
                onClick={() => setNotifOpen(false)}
              />
              <div
                className="card animate-scale-in"
                style={{
                  position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                  width: 288, zIndex: 200,
                  boxShadow: '0 12px 40px rgba(0,0,0,.3)',
                }}
              >
                <div style={{
                  padding: '14px 18px 12px',
                  borderBottom: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em' }}>
                    Notifications
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600, cursor: 'pointer' }}>
                    Mark all read
                  </span>
                </div>
                <div style={{ padding: '20px 18px', fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center' }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>🔔</div>
                  No new notifications
                </div>
              </div>
            </>
          )}
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 22, background: 'var(--border)', margin: '0 2px' }} />

        {/* Avatar + name */}
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
            padding: '4px 6px', borderRadius: 'var(--radius-sm)',
            transition: 'background .15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-hover)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <div
            className="logo-gradient"
            style={{
              width: 30, height: 30, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 800, fontSize: 12, flexShrink: 0,
              boxShadow: '0 0 0 2px rgba(124,130,245,.3)',
            }}
          >S</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text)', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Suhasini
            </span>
            <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>Admin</span>
          </div>
          <Icon name="chevDown" size={13} style={{ color: 'var(--text-muted)' }} />
        </div>
      </div>
    </header>
  )
}
