import { useState } from 'react'
import Card from '../components/ui/Card'

const DAYS  = ['SUN','MON','TUE','WED','THU','FRI','SAT']
const TIMES = ['9:00am','9:30am','10:00am','10:30am','11:00am','11:30am','12:00pm','12:30pm','1:00pm','1:30pm','2:00pm','2:30pm']

export default function MeetingsPage() {
  const [sel, setSel] = useState(6)
  const [selTime, setSelTime] = useState(null)
  const dates = Array.from({ length: 31 }, (_, i) => i + 1)

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">My Calendar</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          View and manage scheduled meetings for your agents.
        </p>
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 0 }}>
          {/* Calendar */}
          <div style={{ padding: '24px 28px', borderRight: '1px solid var(--border)' }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: 15, letterSpacing: '-0.03em' }}>Jesse College</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <span>⏱ 30 min</span>
                <span>📹 Cal Video</span>
                <span>🌐 Asia/Kolkata</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontWeight: 700, color: 'var(--text)', fontSize: 14, letterSpacing: '-0.02em' }}>March 2026</span>
              <div style={{ display: 'flex', gap: 4 }}>
                {['‹','›'].map((a) => (
                  <button key={a} className="btn btn-ghost btn-sm" style={{ padding: '4px 10px', fontSize: 14 }}>{a}</button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2, marginBottom: 6 }}>
              {DAYS.map((d) => (
                <div key={d} style={{ textAlign: 'center', fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, padding: '3px 0', letterSpacing: '0.04em' }}>{d}</div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2 }}>
              {dates.map((d) => (
                <div
                  key={d}
                  onClick={() => setSel(d)}
                  style={{
                    textAlign: 'center', padding: '7px 0', borderRadius: 8,
                    cursor: 'pointer', fontSize: 13,
                    background: sel === d ? 'var(--accent-gradient)' : 'transparent',
                    color: sel === d ? '#fff' : 'var(--text)',
                    fontWeight: sel === d ? 700 : 400,
                    transition: 'all .12s',
                    boxShadow: sel === d ? '0 2px 8px rgba(124,130,245,.35)' : 'none',
                  }}
                  onMouseEnter={e => { if (sel !== d) e.currentTarget.style.background = 'var(--surface-hover)' }}
                  onMouseLeave={e => { if (sel !== d) e.currentTarget.style.background = 'transparent' }}
                >{d}</div>
              ))}
            </div>
          </div>

          {/* Time slots */}
          <div style={{ padding: '24px 28px' }}>
            <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 16, fontSize: 14, letterSpacing: '-0.03em' }}>
              Thursday, March {String(sel).padStart(2,'0')} 2026
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 380, overflowY: 'auto' }}>
              {TIMES.map((ti) => (
                <div
                  key={ti}
                  onClick={() => setSelTime(ti)}
                  style={{
                    padding: '11px 16px', borderRadius: 10,
                    background: selTime === ti ? 'var(--accent-light)' : 'var(--surface-hover)',
                    fontSize: 13, fontWeight: selTime === ti ? 600 : 400,
                    color: selTime === ti ? 'var(--accent)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    border: selTime === ti ? '1px solid rgba(124,130,245,.3)' : '1px solid transparent',
                    transition: 'all .14s',
                  }}
                  onMouseEnter={e => { if (selTime !== ti) { e.currentTarget.style.borderColor = 'rgba(124,130,245,.2)'; e.currentTarget.style.color = 'var(--text)' } }}
                  onMouseLeave={e => { if (selTime !== ti) { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)' } }}
                >
                  {ti}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
