import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'
import { LEAD_GROUPS } from '../lib/data'
import LeadsGroupPage from './LeadsGroupPage'

export default function LeadsPage() {
  const [groups, setGroups]   = useState(LEAD_GROUPS)
  const [viewing, setViewing] = useState(null) // group object | null

  // Navigate into group
  if (viewing) {
    return <LeadsGroupPage group={viewing} onBack={() => setViewing(null)} />
  }

  const totalContacts = groups.reduce((a, g) => a + g.contacts, 0)
  const remove = (id) => setGroups((p) => p.filter((g) => g.id !== id))

  return (
    <div className="content-inner animate-fade-in">

      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12,
      }}>
        <div>
          <h1 className="page-title">Your Groups</h1>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4, margin: '4px 0 0' }}>
            {groups.length} contact groups ·{' '}
            <span style={{ color: 'var(--text)', fontWeight: 600 }}>
              {totalContacts.toLocaleString()}
            </span>{' '}
            total contacts
          </p>
        </div>
        <Button variant="primary">
          <Icon name="plus" size={14} />
          Add New Group
        </Button>
      </div>

      {/* Group cards grid */}
      <div
        className="stagger"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
          gap: 16,
        }}
      >
        {groups.map((g) => (
          <GroupCard
            key={g.id}
            group={g}
            onView={() => setViewing(g)}
            onDelete={() => remove(g.id)}
          />
        ))}
      </div>

      {groups.length === 0 && (
        <div className="empty-state" style={{ marginTop: 8 }}>
          <Icon name="leads" size={32} style={{ opacity: 0.3, marginBottom: 12 }} />
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
            No groups yet
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Create a group to start organising your contacts
          </div>
        </div>
      )}
    </div>
  )
}

// ── Group Card ────────────────────────────────────────────────────────────────
function GroupCard({ group, onView, onDelete }) {
  return (
    <Card hover className="animate-slide-up" style={{ padding: 0, overflow: 'hidden' }}>
      {/* Accent bar */}
      <div style={{ height: 3, background: 'var(--accent-gradient)' }} />

      <div style={{ padding: 20 }}>
        {/* Card header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', marginBottom: 10, gap: 8,
        }}>
          <div style={{
            fontSize: 14, fontWeight: 700, color: 'var(--text)',
            letterSpacing: '-0.02em', lineHeight: 1.3,
            wordBreak: 'break-word', flex: 1,
          }}>
            {group.name}
          </div>
          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--accent)',
            background: 'var(--accent-light)', padding: '2px 9px',
            borderRadius: 99, flexShrink: 0,
            border: '1px solid rgba(124,130,245,.18)',
          }}>
            {group.contacts.toLocaleString()}
          </div>
        </div>

        {/* Preview */}
        <div style={{
          fontSize: 11.5, color: 'var(--text-muted)',
          marginBottom: 18, lineHeight: 1.5,
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {group.preview}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8 }}>
          <Button
            variant="secondary"
            size="sm"
            style={{ flex: 1, justifyContent: 'center', fontSize: 12 }}
            onClick={onView}
          >
            <Icon name="leads" size={12} />
            View
          </Button>
          <Button
            variant="danger"
            size="sm"
            style={{ flex: 1, justifyContent: 'center', fontSize: 12 }}
            onClick={onDelete}
          >
            <Icon name="trash" size={12} />
            Delete
          </Button>
        </div>
      </div>
    </Card>
  )
}
