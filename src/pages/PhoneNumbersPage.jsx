import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS } from '../lib/data'

export default function PhoneNumbersPage() {
  const [agentId, setAgentId] = useState('')
  const [phone, setPhone] = useState('')
  const [assigned, setAssigned] = useState(false)

  const handleAssign = () => {
    if (!agentId || !phone) return
    setAssigned(true)
    setTimeout(() => setAssigned(false), 2500)
  }

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Phone Numbers</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          Assign phone numbers to your AI agents.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Card style={{ padding: 36, maxWidth: 480, width: '100%' }}>
          {/* Icon header */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{
              width: 64, height: 64, borderRadius: 20, margin: '0 auto 14px',
              background: 'var(--accent-light)',
              border: '1px solid rgba(124,130,245,.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name="phone" size={26} style={{ color: 'var(--accent)' }} />
            </div>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)', margin: '0 0 6px', letterSpacing: '-0.04em' }}>
              Assign Phone Number
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>
              Connect a phone number to your AI agent
            </p>
          </div>

          <Select label="Select Agent" value={agentId} onChange={(e) => setAgentId(e.target.value)}>
            <option value="">— Select Agent —</option>
            {SEED_AGENTS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </Select>

          <Select label="Select Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)}>
            <option value="">— Select Number —</option>
            <option value="+91 7989288566">+91 7989288566</option>
            <option value="+91 9876543210">+91 9876543210</option>
            <option value="+1 415 555 0100">+1 415 555 0100</option>
          </Select>

          <Button
            variant={assigned ? 'success' : 'primary'}
            full
            onClick={handleAssign}
            disabled={!agentId || !phone}
          >
            <Icon name={assigned ? 'check' : 'phone'} size={14} />
            {assigned ? 'Assigned Successfully!' : 'Assign Number'}
          </Button>
        </Card>
      </div>
    </div>
  )
}
