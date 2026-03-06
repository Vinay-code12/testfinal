import { useState } from 'react'
import Card from '../components/ui/Card'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS } from '../lib/data'

export default function EmailsPage() {
  const [agent, setAgent] = useState('')

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Agent Emails</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          View emails sent by your agents to leads.
        </p>
      </div>

      <Card style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', maxWidth: 300 }}>
          <Select label="Select Agent" value={agent} onChange={(e) => setAgent(e.target.value)}>
            <option value="">— Select Agent —</option>
            {SEED_AGENTS.map((a) => <option key={a.id}>{a.name}</option>)}
          </Select>
        </div>
        <div style={{ overflow: 'auto' }}>
          <table className="app-table">
            <thead>
              <tr>{['Recipient', 'Subject', 'Body Preview', 'Sent At', 'Action'].map((h) => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 48 }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>✉️</div>
                  <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
                    {agent ? 'No emails found' : 'Select an agent'}
                  </div>
                  <div style={{ fontSize: 13 }}>
                    {agent ? 'No emails found for this agent.' : 'Please select an agent to view emails.'}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
