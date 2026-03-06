import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Icon } from '../ui'
import { Textarea } from '../ui/Input'

export default function AgentPrompts({ agent, onUpdate }) {
  const [saved, setSaved] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { prompt: agent.prompt || '' },
  })

  const onSubmit = (data) => {
    onUpdate?.({ prompt: data.prompt })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div style={{ maxWidth: 720 }}>
      <div className="section-title" style={{ marginBottom: 4 }}>Agent System Prompt</div>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 22 }}>
        Define the system-level instructions that govern your agent's behavior, tone, and objectives.
        This prompt runs before every conversation.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Textarea
          label="System Prompt"
          error={errors.prompt?.message}
          style={{ minHeight: 240, fontFamily: 'var(--font-mono, monospace)', fontSize: 13 }}
          placeholder="You are a helpful AI agent for…"
          {...register('prompt', { required: 'Prompt is required' })}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
          <Button type="submit" variant="primary">
            <Icon name="save" size={13} />Save Prompt
          </Button>
          {saved && (
            <span style={{ fontSize: 13, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Icon name="check" size={13} />Prompt saved
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
