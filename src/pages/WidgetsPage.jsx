import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'
import { SEED_AGENTS } from '../lib/data'

export default function WidgetsPage() {
  const [copied, setCopied] = useState(null)

  const copy = (id) => {
    const url = `<script src="https://ai.mavriq.co.in/widget/${id}"><\/script>`
    navigator.clipboard?.writeText(url).catch(() => {})
    setCopied(id)
    setTimeout(() => setCopied(null), 1800)
  }

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Agent Widgets</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          Embed your AI agents on any website using the script tags below.
        </p>
      </div>

      <Card style={{ overflow: 'hidden' }}>
        <div style={{ overflow: 'auto' }}>
          <table className="app-table">
            <thead>
              <tr>{['#', 'Agent Name', 'Agent ID', 'Widget URL', 'Copy'].map((h) => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {SEED_AGENTS.map((a, i) => {
                const snippet = `<script src="https://ai.mavriq.co.in/widget/${a.id}"><\/script>`
                return (
                  <tr key={a.id}>
                    <td style={{ color: 'var(--text-muted)', width: 40, fontWeight: 700, fontSize: 12 }}>{i + 1}</td>
                    <td style={{ fontWeight: 600 }}>{a.name}</td>
                    <td className="mono" style={{ fontSize: 10.5, color: 'var(--accent)' }}>{a.id}</td>
                    <td className="mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {snippet}
                    </td>
                    <td>
                      <Button
                        variant={copied === a.id ? 'success' : 'ghost'}
                        size="sm"
                        onClick={() => copy(a.id)}
                      >
                        <Icon name={copied === a.id ? 'check' : 'copy'} size={12} />
                        {copied === a.id ? 'Copied!' : 'Copy'}
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
