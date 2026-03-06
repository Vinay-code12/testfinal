import { useState } from 'react'
import { cn } from '../utils/cn'
import { Icon, Badge } from '../components/ui'
import AgentKnowledge from '../components/agents/AgentKnowledge'
import FirstMessage from '../components/agents/FirstMessage'
import AgentPrompts from '../components/agents/AgentPrompts'

const TABS = [
  { id: 'knowledge',    label: 'Agents Knowledge', icon: 'file'  },
  { id: 'firstMessage', label: 'First Message',     icon: 'email' },
  { id: 'prompts',      label: 'Agents Prompts',    icon: 'zap'   },
]

export default function AgentDetailsPage({ agent, onBack, onUpdate }) {
  const [tab, setTab] = useState('knowledge')

  return (
    <div className="content-inner animate-fade-in">

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 22 }}>
        <button
          className="btn btn-ghost btn-sm"
          style={{ gap: 5, paddingLeft: 8 }}
          onClick={onBack}
        >
          <Icon name="chevRight" size={12} style={{ transform: 'rotate(180deg)' }} />
          My Agents
        </button>
        <Icon name="chevRight" size={13} style={{ color: 'var(--text-muted)' }} />
        <span style={{ color: 'var(--text)', fontWeight: 600, fontSize: 13, letterSpacing: '-0.01em' }}>
          {agent.name}
        </span>
      </div>

      {/* Agent header */}
      <div style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--card-shadow)',
        borderRadius: '12px 12px 0 0',
        borderBottom: 'none',
        padding: '20px 24px',
        display: 'flex', alignItems: 'center', gap: 18,
        flexWrap: 'wrap',
      }}>
        <div
          className="logo-gradient"
          style={{
            width: 48, height: 48, borderRadius: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 800, fontSize: 20, flexShrink: 0,
            boxShadow: '0 4px 16px rgba(124,130,245,.3)',
          }}
        >
          {agent.name[0]?.toUpperCase()}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.04em' }}>
            {agent.name}
          </div>
          <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
            {agent.id}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexShrink: 0, flexWrap: 'wrap' }}>
          <Badge color="accent">{agent.language.toUpperCase()}</Badge>
          <Badge color={agent.status ? 'success' : 'danger'}>
            {agent.status ? '● Active' : '○ Inactive'}
          </Badge>
          {agent.phone !== 'N/A' && (
            <Badge color="warning">📞 {agent.phone}</Badge>
          )}
        </div>
      </div>

      {/* Tabs + content — NO overflow:hidden so modals are not clipped */}
      <div style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--card-shadow)',
        borderRadius: '0 0 12px 12px',
        borderTop: 'none',
      }}>
        {/* Tab bar */}
        <div className="tab-bar">
          {TABS.map((tb) => (
            <button
              key={tb.id}
              className={cn('tab-btn', tab === tb.id && 'active')}
              onClick={() => setTab(tb.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <Icon name={tb.icon} size={13} />
              {tb.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ padding: 28 }} className="animate-slide-up" key={tab}>
          {tab === 'knowledge' && (
            <AgentKnowledge agent={agent} onUpdate={(patch) => onUpdate(agent.id, patch)} />
          )}
          {tab === 'firstMessage' && (
            <FirstMessage agent={agent} onUpdate={(patch) => onUpdate(agent.id, patch)} />
          )}
          {tab === 'prompts' && (
            <AgentPrompts agent={agent} onUpdate={(patch) => onUpdate(agent.id, patch)} />
          )}
        </div>
      </div>

    </div>
  )
}
