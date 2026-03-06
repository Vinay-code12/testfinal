import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS } from '../lib/data'

export default function AnalyticsPage() {
  const [agent, setAgent] = useState('')

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Agent Call Analysis</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          Select an agent to view detailed call performance analytics.
        </p>
      </div>

      <Card style={{ padding: 28 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 24, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 240, maxWidth: 340 }}>
            <Select label="Filter by Agent" value={agent} onChange={(e) => setAgent(e.target.value)}>
              <option value="">— Select the Agent —</option>
              {SEED_AGENTS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </Select>
          </div>
          <Button variant="success" style={{ marginBottom: 16 }}>
            <Icon name="leads" size={13} />Export Excel
          </Button>
        </div>

        {!agent ? (
          <div className="info-box">
            <Icon name="activity" size={16} />
            Please select an agent to view call data.
          </div>
        ) : (
          <div className="empty-state">
            <div style={{ fontSize: 32, marginBottom: 12 }}>📊</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>No data yet</div>
            <div style={{ fontSize: 13 }}>No call data available for this agent yet.</div>
          </div>
        )}
      </Card>
    </div>
  )
}
