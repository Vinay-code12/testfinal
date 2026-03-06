import { StatCard, Badge } from '../components/ui'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { CALL_HISTORY } from '../lib/data'

export default function DashboardPage() {
  return (
    <div className="content-inner animate-fade-in">
      {/* Page header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <div style={{
            width: 6, height: 6, borderRadius: '50%',
            background: 'var(--success)',
            boxShadow: '0 0 8px var(--success)',
          }} />
          <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Live</span>
        </div>
        <h1 className="page-title">Dashboard</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          Welcome back, Suhasini! Here's what's happening with your agents.
        </p>
      </div>

      {/* Stats grid */}
      <div className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 24 }}>
        <StatCard className="animate-slide-up" iconName="call"     label="Total Calls"    value="0"  color="#7c82f5" />
        <StatCard className="animate-slide-up" iconName="agents"   label="Total Agents"   value="5"  color="#3ecf8e" />
        <StatCard className="animate-slide-up" iconName="activity" label="Today's Calls"  value="0"  color="#f5a623" />
        <StatCard className="animate-slide-up" iconName="trendUp"  label="Positive Leads" value="0"  color="#f06060" />
      </div>

      {/* Middle row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20, marginBottom: 24 }}>
        {/* Calls Target */}
        <Card>
          <div style={{ padding: '22px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <div className="section-title">Calls Target</div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', background: 'var(--surface-hover)', padding: '3px 10px', borderRadius: 99, border: '1px solid var(--border)' }}>
                March 2026
              </span>
            </div>
            <div style={{ textAlign: 'center', padding: '8px 0 20px' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Total Leads</div>
              <div style={{ fontSize: 52, fontWeight: 800, color: 'var(--text)', lineHeight: 1, letterSpacing: '-0.05em' }}>0</div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', maxWidth: 200, margin: '10px auto 0', lineHeight: 1.6 }}>
                Leads are calls assigned to agents. Below data shows the lead reach analytics.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', paddingTop: 18, borderTop: '1px solid var(--border)' }}>
              {[['Target', '#7c82f5'], ['Reached', '#3ecf8e'], ['Pending', '#f5a623']].map(([l, c]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{l}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: c, letterSpacing: '-0.04em' }}>0</div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Credits */}
        <Card>
          <div style={{ padding: '22px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
              <div className="section-title">Credits Analytics</div>
              <Button variant="primary" size="sm">Get Credits</Button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              {/* Donut */}
              <div className="donut-wrap" style={{ flexShrink: 0 }}>
                <svg width={96} height={96} viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="var(--border)" strokeWidth="11" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="url(#grad)" strokeWidth="11"
                    strokeDasharray="239" strokeDashoffset="8" strokeLinecap="round"
                    transform="rotate(-90 50 50)" />
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#7c82f5"/>
                      <stop offset="100%" stopColor="#9b5de5"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="donut-label">1984%</div>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 16 }}>
                  {[['Total', '10,000'], ['Used', '198,437'], ['Left', '0']].map(([l, v]) => (
                    <div key={l} style={{ background: 'var(--surface-hover)', borderRadius: 8, padding: '10px 10px 8px', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{l}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.03em' }}>{v}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button variant="primary" size="sm">Buy More</Button>
                  <Button variant="ghost" size="sm">Support</Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent calls */}
      <Card>
        <div style={{ padding: '18px 22px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="section-title">Recent Call Activity</div>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>
            {CALL_HISTORY.length} records
          </span>
        </div>
        <div style={{ overflow: 'auto' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Agent', 'Status', 'Duration', 'Time'].map((h) => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {CALL_HISTORY.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600 }}>{r.agent}</td>
                  <td>
                    <Badge color={r.status === 'completed' ? 'success' : 'danger'}>{r.status}</Badge>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12.5 }}>{r.duration}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 12.5 }}>{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
