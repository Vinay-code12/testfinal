import { useState, useEffect } from 'react'
import { useTheme } from './hooks/useTheme'
import Sidebar from './components/layout/Sidebar'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import DashboardPage    from './pages/DashboardPage'
import MyAgentsPage     from './pages/MyAgentsPage'
import AnalyticsPage    from './pages/AnalyticsPage'
import PhoneNumbersPage from './pages/PhoneNumbersPage'
import LeadsPage        from './pages/LeadsPage'
import CallHistoryPage  from './pages/CallHistoryPage'
import MeetingsPage     from './pages/MeetingsPage'
import EmailsPage       from './pages/EmailsPage'
import WhatsAppPage     from './pages/WhatsAppPage'
import WidgetsPage      from './pages/WidgetsPage'
import AgentLeadsPage   from './pages/AgentLeadsPage'
import IntegrationsPage from './pages/IntegrationsPage'
import SettingsPage     from './pages/SettingsPage'

const PAGE_MAP = {
  dashboard:    DashboardPage,
  agents:       MyAgentsPage,
  analytics:    AnalyticsPage,
  phone:        PhoneNumbersPage,
  leads:        LeadsPage,
  calls:        CallHistoryPage,
  meetings:     MeetingsPage,
  emails:       EmailsPage,
  whatsapp:     WhatsAppPage,
  widgets:      WidgetsPage,
  agentleads:   AgentLeadsPage,
  integrations: IntegrationsPage,
  settings:     SettingsPage,
}

export default function App() {
  const { dark, toggle } = useTheme()
  const [page, setPage] = useState('dashboard')

  // Desktop: icon-only collapsed sidebar
  const [collapsed, setCollapsed] = useState(false)
  // Mobile: full-screen overlay
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const handler = (e) => {
      setIsMobile(e.matches)
      if (e.matches) { setMobileOpen(false) }
    }
    setIsMobile(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Close mobile sidebar when page changes
  const handleSetPage = (p) => {
    setPage(p)
    if (isMobile) setMobileOpen(false)
  }

  const handleHamburger = () => {
    if (isMobile) {
      setMobileOpen((v) => !v)
    } else {
      setCollapsed((v) => !v)
    }
  }

  const PageComponent = PAGE_MAP[page] ?? DashboardPage

  // How much to offset main content
  const sidebarOffset = isMobile
    ? 0
    : collapsed
      ? 'var(--sidebar-collapsed-width)'
      : 'var(--sidebar-width)'

  return (
    <div className="app-bg" style={{ minHeight: '100vh' }}>

      {/* Mobile backdrop */}
      {isMobile && mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 99,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            animation: 'fadeIn .2s ease-out',
          }}
        />
      )}

      <Sidebar
        page={page}
        setPage={handleSetPage}
        collapsed={collapsed}
        isMobile={isMobile}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Navbar
        dark={dark}
        toggleTheme={toggle}
        onHamburger={handleHamburger}
        sidebarOffset={sidebarOffset}
      />

      <main
        className="main-content"
        style={{
          marginLeft: sidebarOffset,
          transition: 'margin-left .28s cubic-bezier(.4,0,.2,1)',
        }}
      >
        <PageComponent />
        <Footer />
      </main>
    </div>
  )
}
