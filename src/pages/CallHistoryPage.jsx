import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Badge } from '../components/ui'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS, CALL_HISTORY } from '../lib/data'

export default function CallHistoryPage() {
  const [filter, setFilter] = useState('')
  const rows = filter ? CALL_HISTORY.filter((c) => c.agent === filter) : CALL_HISTORY

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Call History</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          Browse and filter call logs for all your agents.
        </p>
      </div>

      <Card style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ minWidth: 240, maxWidth: 280 }}>
            <Select label="Filter by Agent" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">— All Agents —</option>
              {SEED_AGENTS.map((a) => <option key={a.id}>{a.name}</option>)}
            </Select>
          </div>
          {filter && (
            <button
              className="btn btn-ghost btn-sm"
              style={{ marginBottom: 16 }}
              onClick={() => setFilter('')}
            >Clear filter</button>
          )}
          <div style={{ marginLeft: 'auto', marginBottom: 16 }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>
              {rows.length} result{rows.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
        <div style={{ overflow: 'auto' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Conversation ID', 'Agent Name', 'Status', 'Duration', 'Initiation Time', 'Actions'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40 }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>📭</div>
                  No calls found.
                </td></tr>
              ) : rows.map((r) => (
                <tr key={r.id}>
                  <td className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.id}</td>
                  <td style={{ fontWeight: 600 }}>{r.agent}</td>
                  <td><Badge color={r.status === 'completed' ? 'success' : 'danger'}>{r.status}</Badge></td>
                  <td style={{ fontFamily: 'monospace', fontSize: 13 }}>{r.duration}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 12.5 }}>{r.time}</td>
                  <td><Button variant="secondary" size="sm">View</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
