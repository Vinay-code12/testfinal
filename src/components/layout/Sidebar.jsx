import { cn } from '../../utils/cn'
import { Icon } from '../ui'
import Logo from './Logo'

const NAV_ITEMS = [
  { id: 'dashboard',    icon: 'dashboard',   label: 'Dashboards'          },
  { id: 'agents',       icon: 'agents',      label: 'My Agents'           },
  { id: 'analytics',   icon: 'analytics',   label: 'Analytics'           },
  { id: 'phone',        icon: 'phone',       label: 'Phone Numbers'       },
  { id: 'leads',        icon: 'leads',       label: 'Leads'               },
  { id: 'calls',        icon: 'call',        label: 'Call History'        },
  { id: 'meetings',     icon: 'calendar',    label: 'Meetings Scheduled'  },
  { id: 'emails',       icon: 'email',       label: 'Emails'              },
  { id: 'whatsapp',     icon: 'whatsapp',    label: 'Whatsapp Messages'   },
  { id: 'widgets',      icon: 'widget',      label: 'Widgets'             },
  { id: 'agentleads',   icon: 'agentLeads',  label: 'Agent Leads'         },
  { id: 'integrations', icon: 'integration', label: 'Integrations'        },
  { id: 'settings',     icon: 'settings',    label: 'Settings'            },
]

function NavItem({ item, active, onClick, iconOnly }) {
  return (
    <div
      title={iconOnly ? item.label : undefined}
      className={cn('nav-item', active && 'active')}
      onClick={() => onClick(item.id)}
      style={{
        justifyContent: iconOnly ? 'center' : 'flex-start',
        padding: iconOnly ? '10px' : '9px 12px',
        margin: iconOnly ? '1px auto' : '1px 10px',
        width: iconOnly ? 40 : undefined,
        position: 'relative',
      }}
    >
      <span style={{
        color: active ? 'var(--accent)' : 'var(--text-muted)',
        flexShrink: 0, display: 'flex',
        transition: 'color .15s',
      }}>
        <Icon name={item.icon} size={16} strokeWidth={active ? 2.2 : 1.8} />
      </span>

      {/* Label — hidden when icon-only */}
      {!iconOnly && (
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>
          {item.label}
        </span>
      )}

      {/* Active indicator dot in icon-only mode */}
      {iconOnly && active && (
        <span style={{
          position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)',
          width: 4, height: 4, borderRadius: '50%',
          background: 'var(--accent)',
        }} />
      )}
    </div>
  )
}

export default function Sidebar({ page, setPage, collapsed, isMobile, mobileOpen, onClose }) {
  // Icon-only when desktop collapsed (never icon-only on mobile)
  const iconOnly = !isMobile && collapsed

  // Visibility logic
  // Desktop: always visible, width changes
  // Mobile: off-screen unless mobileOpen
  const hidden = isMobile && !mobileOpen

  return (
    <aside
      style={{
        width: isMobile ? '100vw' : collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
        maxWidth: isMobile ? 280 : undefined,
        background: 'var(--sidebar)',
        borderRight: '1px solid var(--sidebar-border)',
        position: 'fixed', top: 0, left: 0,
        height: '100vh', zIndex: isMobile ? 200 : 100,
        display: 'flex', flexDirection: 'column',
        transition: 'width .28s cubic-bezier(.4,0,.2,1), transform .28s cubic-bezier(.4,0,.2,1)',
        transform: hidden ? 'translateX(-100%)' : 'translateX(0)',
        overflow: 'hidden',
      }}
    >
      {/* Logo area */}
      <div style={{
        padding: iconOnly ? '0' : '16px 18px 14px',
        height: 'var(--nav-height)',
        borderBottom: '1px solid var(--sidebar-border)',
        flexShrink: 0,
        display: 'flex', alignItems: 'center',
        justifyContent: iconOnly ? 'center' : 'flex-start',
      }}>
        {iconOnly ? (
          /* Collapsed: just the M icon */
          <div
            className="logo-gradient"
            style={{
              width: 34, height: 34, borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 900, fontSize: 16, flexShrink: 0,
              boxShadow: '0 2px 12px rgba(124,130,245,.4)',
            }}
          >M</div>
        ) : (
          <>
            <Logo />
            {/* Close button on mobile */}
            {isMobile && (
              <button
                onClick={onClose}
                style={{
                  marginLeft: 'auto', background: 'transparent', border: 'none',
                  cursor: 'pointer', color: 'var(--text-muted)', padding: 4,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: 8,
                }}
              >
                <Icon name="x" size={18} />
              </button>
            )}
          </>
        )}
      </div>

      {/* Nav section label */}
      {!iconOnly && (
        <div style={{ padding: '14px 20px 4px', flexShrink: 0 }}>
          <span style={{
            fontSize: 10, fontWeight: 700, color: 'var(--text-muted)',
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            Navigation
          </span>
        </div>
      )}

      {/* Navigation */}
      <nav style={{
        flex: 1, overflowY: 'auto', overflowX: 'hidden',
        padding: iconOnly ? '8px 0' : '4px 0 8px',
        display: 'flex', flexDirection: 'column',
        alignItems: iconOnly ? 'center' : 'stretch',
      }}>
        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            active={page === item.id}
            onClick={setPage}
            iconOnly={iconOnly}
          />
        ))}
      </nav>

      {/* User profile */}
      <div style={{
        borderTop: '1px solid var(--sidebar-border)',
        padding: iconOnly ? '12px 0' : '12px 14px',
        flexShrink: 0,
        display: 'flex',
        justifyContent: iconOnly ? 'center' : 'stretch',
      }}>
        <div
          title={iconOnly ? 'Suhasini — Pro Plan' : undefined}
          style={{
            display: 'flex', alignItems: 'center',
            gap: iconOnly ? 0 : 10,
            padding: '8px',
            borderRadius: 'var(--radius-sm)',
            cursor: 'pointer',
            justifyContent: iconOnly ? 'center' : 'flex-start',
            transition: 'background .15s',
            width: iconOnly ? 40 : '100%',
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
            }}
          >S</div>
          {!iconOnly && (
            <>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 13, fontWeight: 600, color: 'var(--text)',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  letterSpacing: '-0.02em',
                }}>Suhasini</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Pro</span> Plan
                </div>
              </div>
              <Icon name="logOut" size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            </>
          )}
        </div>
      </div>
    </aside>
  )
}
