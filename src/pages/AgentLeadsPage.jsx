import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS } from '../lib/data'

export default function AgentLeadsPage() {
  const [agent, setAgent] = useState('')

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Agent Leads</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          View and analyze lead data captured by your agents.
        </p>
      </div>

      <Card style={{ padding: 28 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 24, flexWrap: 'wrap' }}>
          <div style={{ minWidth: 240, maxWidth: 320 }}>
            <Select label="Select Agent" value={agent} onChange={(e) => setAgent(e.target.value)}>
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
            <Icon name="agentLeads" size={16} />
            Please select an agent to view lead data.
          </div>
        ) : (
          <div className="empty-state">
            <div style={{ fontSize: 32, marginBottom: 12 }}>📋</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>No leads yet</div>
            <div style={{ fontSize: 13 }}>No lead data available for this agent yet.</div>
          </div>
        )}
      </Card>
    </div>
  )
}
