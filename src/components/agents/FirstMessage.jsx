import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Icon } from '../ui'
import { Textarea } from '../ui/Input'

export default function FirstMessage({ agent, onUpdate }) {
  const [saved, setSaved] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { message: agent.firstMessage || '' },
  })

  const onSubmit = (data) => {
    onUpdate?.({ firstMessage: data.message })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <div className="section-title" style={{ marginBottom: 4 }}>First Message</div>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 22 }}>
        Configure the opening message your agent sends to leads.
        Use <code style={{ background: 'var(--accent-light)', color: 'var(--accent)', padding: '1px 5px', borderRadius: 4, fontSize: 12 }}>{'{{name}}'}</code> as a name placeholder.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Textarea
          label="Message Content"
          error={errors.message?.message}
          style={{ minHeight: 140 }}
          placeholder="Type your first message here…"
          {...register('message', { required: 'Message is required' })}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
          <Button type="submit" variant="primary">
            <Icon name="save" size={13} />Save Message
          </Button>
          {saved && (
            <span style={{ fontSize: 13, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Icon name="check" size={13} />Saved successfully
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
