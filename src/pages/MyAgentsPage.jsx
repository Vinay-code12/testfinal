import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Badge, Toggle, Icon } from '../components/ui'
import Card from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import AgentDetailsPage from './AgentDetailsPage'
import { useAgents } from '../hooks/useAgents'

export default function MyAgentsPage() {
  const { agents, addAgent, toggleStatus, updateAgent } = useAgents()
  const [selected, setSelected] = useState(null)
  const [showCreate, setShowCreate] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  if (selected) {
    const live = agents.find((a) => a.id === selected.id) || selected
    return (
      <AgentDetailsPage
        agent={live}
        onBack={() => setSelected(null)}
        onUpdate={updateAgent}
      />
    )
  }

  const onSubmit = ({ agentName }) => {
    addAgent(agentName.trim())
    reset()
    setShowCreate(false)
  }

  return (
    <div className="content-inner animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">My Agents</h1>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            {agents.length} agent{agents.length !== 1 ? 's' : ''} configured
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowCreate((v) => !v)}>
          <Icon name={showCreate ? 'x' : 'plus'} size={14} />
          {showCreate ? 'Cancel' : 'Create Agent'}
        </Button>
      </div>

      {/* Create form — centered modal */}
      {showCreate && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 50,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setShowCreate(false)}
        >
          <Card
            className="animate-scale-in"
            style={{ padding: 28, width: '100%', maxWidth: 440, boxShadow: '0 20px 60px rgba(0,0,0,.5)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'var(--accent-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid rgba(124,130,245,.2)',
              }}>
                <Icon name="plus" size={18} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <div className="section-title">Create New Agent</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Set up a new AI agent for your team</div>
              </div>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                label="Agent Name *"
                placeholder="Enter agent name…"
                error={errors.agentName?.message}
                {...register('agentName', { required: 'Agent name is required' })}
              />
              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <Button type="submit" variant="primary" style={{ flex: 1, justifyContent: 'center' }}>
                  <Icon name="plus" size={13} />Create Agent
                </Button>
                <Button type="button" variant="ghost" onClick={() => setShowCreate(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Agents table */}
      <Card style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px 14px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="section-title">Agent List</div>
          <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 99, background: 'var(--accent-light)', color: 'var(--accent)', fontWeight: 700 }}>
            {agents.length} total
          </span>
        </div>
        <div style={{ overflow: 'auto' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Agent ID', 'Name', 'Language', 'Phone', 'Status', ''].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {agents.map((ag) => (
                <tr
                  key={ag.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelected(ag)}
                >
                  <td className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {ag.id.slice(0, 20)}…
                  </td>
                  <td style={{ fontWeight: 600, letterSpacing: '-0.01em' }}>{ag.name}</td>
                  <td>
                    <Badge color="accent">{ag.language.toUpperCase()}</Badge>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 12.5 }}>{ag.phone}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <Toggle on={ag.status} onChange={() => toggleStatus(ag.id)} />
                  </td>
                  <td>
                    <button
                      className="btn btn-secondary btn-sm"
                      style={{ gap: 5 }}
                      onClick={(e) => { e.stopPropagation(); setSelected(ag) }}
                    >
                      View
                      <Icon name="chevRight" size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
