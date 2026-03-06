import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'
import { Input, Select } from '../components/ui/Input'

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)

  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: 'Suhasini',
      email: 'suhasini@mavriq.co.in',
      org: 'MAVRIQ AI',
      timezone: 'Asia/Kolkata',
    },
  })

  const onSubmit = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="content-inner animate-fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Settings</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          Manage your account preferences and plan details.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 24, maxWidth: 880 }}>
        {/* Profile */}
        <Card style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'var(--accent-light)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(124,130,245,.2)',
            }}>
              <Icon name="user" size={18} style={{ color: 'var(--accent)' }} />
            </div>
            <div>
              <div className="section-title">Profile Settings</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>Update your personal info</div>
            </div>
          </div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input label="Full Name" {...register('name')} />
            <Input label="Email Address" type="email" {...register('email')} />
            <Input label="Organization" {...register('org')} />
            <Select label="Timezone" {...register('timezone')}>
              <option>Asia/Kolkata</option>
              <option>America/New_York</option>
              <option>Europe/London</option>
              <option>Asia/Singapore</option>
            </Select>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
              <Button type="submit" variant="primary">
                <Icon name="save" size={13} />Save Changes
              </Button>
              {saved && (
                <span style={{ fontSize: 13, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 5, fontWeight: 600 }}>
                  <Icon name="check" size={13} />Saved!
                </span>
              )}
            </div>
          </form>
        </Card>

        {/* Credits */}
        <Card style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'var(--success-light)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(62,207,142,.2)',
            }}>
              <Icon name="zap" size={18} style={{ color: 'var(--success)' }} />
            </div>
            <div>
              <div className="section-title">Credits & Plan</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>Manage your subscription</div>
            </div>
          </div>

          {/* Plan banner */}
          <div style={{
            background: 'var(--accent-light)',
            border: '1px solid rgba(124,130,245,.2)',
            borderRadius: 10, padding: '14px 18px', marginBottom: 20,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 3 }}>Current Plan</div>
              <div className="gradient-text" style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.04em' }}>Pro Plan</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.02em' }}>10,000</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>credits/month</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
            {[
              ['Total Credits','10,000', '#7c82f5'],
              ['Used Credits','198,437', '#f06060'],
              ['Remaining','0', '#3ecf8e'],
              ['Active Agents','5', '#f5a623'],
            ].map(([l,v,c]) => (
              <div key={l} style={{
                padding: '12px 14px',
                background: 'var(--surface-hover)',
                borderRadius: 10, border: '1px solid var(--border)',
              }}>
                <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{l}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: c, letterSpacing: '-0.04em' }}>{v}</div>
              </div>
            ))}
          </div>
          <Button variant="primary" full>
            <Icon name="zap" size={13} />Upgrade Plan
          </Button>
        </Card>
      </div>
    </div>
  )
}
