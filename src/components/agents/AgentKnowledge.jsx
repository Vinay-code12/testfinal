import { useState, useRef, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Badge, Icon } from '../ui'
import { SEED_AGENTS } from '../../lib/data'

// ─── Modal Overlay ────────────────────────────────────────────────────────────
function Modal({ open, onClose, children }) {
  if (!open) return null
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
        animation: 'fadeIn 0.18s ease-out',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          width: '100%',
          maxWidth: 500,
          boxShadow: 'var(--card-shadow-hover)',
          animation: 'slideUp 0.2s ease-out',
          color: 'var(--text)',
          fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
          /* NO overflow:hidden — it clips dropdowns and scroll */
        }}
      >
        {children}
      </div>
    </div>
  )
}

// ── Modal Header ─────────────────────────────────────────────────────────────
function ModalHeader({ iconName, title, onClose }) {
  return (
    <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border-light)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            border: '1px solid var(--border)',
            background: 'var(--surface-hover)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            color: 'var(--accent)',
          }}>
            <Icon name={iconName} size={18} />
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.03em' }}>
            {title}
          </span>
        </div>
        <button
          onClick={onClose}
          style={{
            width: 32, height: 32, borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'transparent', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-secondary)', fontSize: 20, lineHeight: 1,
            transition: 'background .12s, border-color .12s',
            fontFamily: 'inherit',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--surface-hover)'
            e.currentTarget.style.borderColor = 'var(--accent)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.borderColor = 'var(--border)'
          }}
        >×</button>
      </div>
    </div>
  )
}

// ── Modal Footer ─────────────────────────────────────────────────────────────
function ModalFooter({ onClose, onSubmit, submitLabel = 'Save' }) {
  return (
    <div style={{
      padding: '16px 24px 20px',
      borderTop: '1px solid var(--border-light)',
      display: 'flex', justifyContent: 'flex-end', gap: 10,
    }}>
      <button
        type="button"
        onClick={onClose}
        style={{
          padding: '9px 18px', borderRadius: 8,
          border: '1px solid var(--border)',
          background: 'var(--surface)', color: 'var(--text-secondary)',
          fontWeight: 500, fontSize: 13.5,
          cursor: 'pointer', fontFamily: 'inherit',
          transition: 'background .12s, color .12s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'var(--surface-hover)'
          e.currentTarget.style.color = 'var(--text)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'var(--surface)'
          e.currentTarget.style.color = 'var(--text-secondary)'
        }}
      >Cancel</button>
      <button
        type="button"
        onClick={onSubmit}
        style={{
          padding: '9px 20px', borderRadius: 8, border: 'none',
          background: 'var(--accent-gradient)',
          color: '#fff',
          fontWeight: 600, fontSize: 13.5,
          cursor: 'pointer', fontFamily: 'inherit',
          transition: 'opacity .15s, transform .1s',
          boxShadow: '0 2px 8px rgba(124,130,245,.35)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '0.88'
          e.currentTarget.style.transform = 'translateY(-1px)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '1'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
      >{submitLabel}</button>
    </div>
  )
}

// ── Field wrapper ─────────────────────────────────────────────────────────────
function Field({ label, error, children }) {
  return (
    <div>
      <label style={{
        display: 'block', fontSize: 11.5, fontWeight: 700,
        color: 'var(--text-secondary)', marginBottom: 6,
        letterSpacing: '0.04em', textTransform: 'uppercase',
      }}>
        {label}
      </label>
      {children}
      {error && (
        <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 5, display: 'flex', alignItems: 'center', gap: 4, fontWeight: 500 }}>
          <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </p>
      )}
    </div>
  )
}

// ── Themed Input — uses CSS vars, works in any theme ─────────────────────────
function ThemedInput({ error, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      style={{
        width: '100%', padding: '10px 13px', borderRadius: 8,
        border: `1.5px solid ${error ? 'var(--danger)' : focused ? 'var(--accent)' : 'var(--border)'}`,
        fontSize: 13.5, color: 'var(--text)', outline: 'none',
        background: 'var(--surface-hover)', boxSizing: 'border-box',
        fontFamily: 'inherit',
        transition: 'border-color .15s, box-shadow .15s',
        boxShadow: focused ? '0 0 0 3px rgba(124,130,245,0.12)' : 'none',
      }}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e) }}
      onBlur={(e) => { setFocused(false); props.onBlur?.(e) }}
      {...props}
    />
  )
}

// ── Themed Textarea ───────────────────────────────────────────────────────────
function ThemedTextarea({ error, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <textarea
      style={{
        width: '100%', padding: '10px 13px', borderRadius: 8,
        border: `1.5px solid ${error ? 'var(--danger)' : focused ? 'var(--accent)' : 'var(--border)'}`,
        fontSize: 13.5, color: 'var(--text)', outline: 'none',
        background: 'var(--surface-hover)', boxSizing: 'border-box',
        fontFamily: 'inherit', lineHeight: 1.65,
        resize: 'vertical', minHeight: 120,
        transition: 'border-color .15s, box-shadow .15s',
        boxShadow: focused ? '0 0 0 3px rgba(124,130,245,0.12)' : 'none',
      }}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e) }}
      onBlur={(e) => { setFocused(false); props.onBlur?.(e) }}
      {...props}
    />
  )
}

// ── Themed Select ─────────────────────────────────────────────────────────────
function ThemedSelect({ error, children, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <select
      style={{
        width: '100%', padding: '10px 36px 10px 13px', borderRadius: 8,
        border: `1.5px solid ${error ? 'var(--danger)' : focused ? 'var(--accent)' : 'var(--border)'}`,
        fontSize: 13.5,
        color: props.value === '' ? 'var(--text-muted)' : 'var(--text)',
        outline: 'none', background: 'var(--surface-hover)',
        boxSizing: 'border-box', fontFamily: 'inherit',
        cursor: 'pointer',
        transition: 'border-color .15s, box-shadow .15s',
        boxShadow: focused ? '0 0 0 3px rgba(124,130,245,0.12)' : 'none',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237b7f99' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 13px center',
      }}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e) }}
      onBlur={(e) => { setFocused(false); props.onBlur?.(e) }}
      {...props}
    >
      {children}
    </select>
  )
}

function AgentOptions() {
  return (
    <>
      <option value="">Select an agent…</option>
      {SEED_AGENTS.map((a) => (
        <option key={a.id} value={a.id}>{a.name}</option>
      ))}
    </>
  )
}

// ─── ADD URL MODAL ────────────────────────────────────────────────────────────
function AddURLModal({ open, onClose, onAdd }) {
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    defaultValues: { fileName: '', url: '', agentId: '' },
  })
  const close = () => { reset(); onClose() }
  const onSubmit = (data) => {
    onAdd({ name: data.fileName.trim(), url: data.url.trim(), agentId: data.agentId, type: 'URL', mode: 'Auto' })
    close()
  }

  return (
    <Modal open={open} onClose={close}>
      <ModalHeader iconName="link" title="Add URL" onClose={close} />
      <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Field label="File Name" error={errors.fileName?.message}>
          <ThemedInput
            placeholder="e.g. Product Documentation"
            error={errors.fileName?.message}
            {...register('fileName', { required: 'File name is required' })}
          />
        </Field>
        <Field label="URL" error={errors.url?.message}>
          <ThemedInput
            placeholder="https://example.com/page"
            type="url"
            error={errors.url?.message}
            {...register('url', {
              required: 'URL is required',
              pattern: { value: /^https?:\/\/.+/, message: 'Must start with https://' },
            })}
          />
        </Field>
        <Field label="Select Agent" error={errors.agentId?.message}>
          <ThemedSelect
            value={watch('agentId')}
            error={errors.agentId?.message}
            {...register('agentId', { required: 'Please select an agent' })}
          >
            <AgentOptions />
          </ThemedSelect>
        </Field>
      </div>
      <ModalFooter onClose={close} onSubmit={handleSubmit(onSubmit)} submitLabel="Add URL" />
    </Modal>
  )
}

// ─── ADD TEXT MODAL ───────────────────────────────────────────────────────────
function AddTextModal({ open, onClose, onAdd }) {
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    defaultValues: { fileName: '', textContent: '', agentId: '' },
  })
  const close = () => { reset(); onClose() }
  const onSubmit = (data) => {
    onAdd({ name: data.fileName.trim(), content: data.textContent, agentId: data.agentId, type: 'Text', mode: 'Auto' })
    close()
  }

  return (
    <Modal open={open} onClose={close}>
      <ModalHeader iconName="text" title="Add Text" onClose={close} />
      <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Field label="File Name" error={errors.fileName?.message}>
          <ThemedInput
            placeholder="e.g. FAQs, Policies, Custom Script"
            error={errors.fileName?.message}
            {...register('fileName', { required: 'File name is required' })}
          />
        </Field>
        <Field label="Text Content" error={errors.textContent?.message}>
          <ThemedTextarea
            placeholder="Paste or type your knowledge content here…"
            rows={5}
            error={errors.textContent?.message}
            {...register('textContent', { required: 'Content is required' })}
          />
        </Field>
        <Field label="Select Agent" error={errors.agentId?.message}>
          <ThemedSelect
            value={watch('agentId')}
            error={errors.agentId?.message}
            {...register('agentId', { required: 'Please select an agent' })}
          >
            <AgentOptions />
          </ThemedSelect>
        </Field>
      </div>
      <ModalFooter onClose={close} onSubmit={handleSubmit(onSubmit)} submitLabel="Add Text" />
    </Modal>
  )
}

// ─── ADD FILE MODAL ───────────────────────────────────────────────────────────
const ALLOWED_TYPES  = ['.pdf', '.doc', '.docx', '.csv']
const ALLOWED_ACCEPT = '.pdf,.doc,.docx,.csv'
const ALLOWED_LABELS = ['pdf', 'word', 'csv']

function AddFileModal({ open, onClose, onAdd }) {
  const [dragOver, setDragOver]   = useState(false)
  const [picked, setPicked]       = useState(null)
  const [fileError, setFileError] = useState('')
  const inputRef = useRef()

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    defaultValues: { fileName: '', agentId: '' },
  })

  const validateAndPick = (file) => {
    if (!file) return
    const ext = '.' + file.name.split('.').pop().toLowerCase()
    if (!ALLOWED_TYPES.includes(ext)) {
      setFileError(`Only ${ALLOWED_LABELS.join(', ')} files are allowed`)
      return
    }
    setFileError('')
    setPicked(file)
  }

  const handleDrop = useCallback((e) => {
    e.preventDefault(); setDragOver(false)
    validateAndPick(e.dataTransfer.files[0])
  }, [])

  const close = () => { setPicked(null); setFileError(''); setDragOver(false); reset(); onClose() }

  const onSubmit = (data) => {
    if (!picked) { setFileError('Please select a file'); return }
    onAdd({ name: data.fileName.trim() || picked.name, agentId: data.agentId, type: 'File', mode: 'Auto' })
    close()
  }

  // Derive drop-zone border & bg from state using CSS vars
  const dropBorder = fileError
    ? 'var(--danger)'
    : dragOver
      ? 'var(--accent)'
      : picked
        ? 'var(--success)'
        : 'var(--border)'
  const dropBg = dragOver
    ? 'var(--accent-light)'
    : picked
      ? 'var(--success-light)'
      : 'var(--surface-hover)'

  return (
    <Modal open={open} onClose={close}>
      <ModalHeader iconName="upload" title="Add File" onClose={close} />
      <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>

        {/* File Name */}
        <Field label="File Name">
          <ThemedInput
            placeholder={picked ? picked.name : 'e.g. Product Brochure'}
            {...register('fileName')}
          />
        </Field>

        {/* Drop zone */}
        <Field label="Upload File" error={fileError}>
          <div
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
            style={{
              border: `2px dashed ${dropBorder}`,
              borderRadius: 10, padding: '24px 20px',
              background: dropBg,
              cursor: 'pointer', textAlign: 'center',
              transition: 'all .18s', outline: 'none',
            }}
          >
            <input
              ref={inputRef}
              type="file"
              accept={ALLOWED_ACCEPT}
              style={{ display: 'none' }}
              onChange={(e) => { validateAndPick(e.target.files[0]); e.target.value = '' }}
            />
            {picked ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'var(--success-light)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  border: '1px solid rgba(62,207,142,0.25)',
                  color: 'var(--success)',
                }}>
                  <Icon name="check" size={20} />
                </div>
                <div style={{ textAlign: 'left', minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--success)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 260 }}>
                    {picked.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    {(picked.size / 1024).toFixed(1)} KB · Click to replace
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: 'var(--accent-light)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 12px',
                  color: 'var(--accent)',
                }}>
                  <Icon name="upload" size={22} />
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
                  Click to browse or drag & drop
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 12 }}>Max file size 21 MB</div>
                <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                  {ALLOWED_LABELS.map((lbl) => (
                    <span key={lbl} style={{
                      fontSize: 11.5, padding: '3px 10px', borderRadius: 99,
                      border: '1.5px solid var(--border)',
                      color: 'var(--text-secondary)',
                      background: 'var(--surface)',
                      fontWeight: 500,
                    }}>.{lbl}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        </Field>

        {/* Select Agent */}
        <Field label="Select Agent" error={errors.agentId?.message}>
          <ThemedSelect
            value={watch('agentId')}
            error={errors.agentId?.message}
            {...register('agentId', { required: 'Please select an agent' })}
          >
            <AgentOptions />
          </ThemedSelect>
        </Field>
      </div>
      <ModalFooter onClose={close} onSubmit={handleSubmit(onSubmit)} submitLabel="Add File" />
    </Modal>
  )
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────
export default function AgentKnowledge({ agent, onUpdate }) {
  const [knowledge, setKnowledge] = useState(agent.knowledge || [])
  const [modal, setModal] = useState(null)

  const addItem = (item) => {
    const next = [...knowledge, { id: Date.now(), ...item }]
    setKnowledge(next)
    onUpdate?.({ knowledge: next })
  }

  const remove = (id) => {
    const next = knowledge.filter((k) => k.id !== id)
    setKnowledge(next)
    onUpdate?.({ knowledge: next })
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div className="section-title">Knowledge Base</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
            Upload documents, URLs or text to power your agent's responses.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button variant="secondary" onClick={() => setModal('url')}>
            <Icon name="link" size={13} />Add URL
          </Button>
          <Button variant="secondary" onClick={() => setModal('text')}>
            <Icon name="text" size={13} />Add Text
          </Button>
          <Button variant="primary" onClick={() => setModal('file')}>
            <Icon name="upload" size={13} />Add File
          </Button>
        </div>
      </div>

      {knowledge.length === 0 ? (
        <div
          className="empty-state"
          onClick={() => setModal('file')}
          style={{ cursor: 'pointer' }}
        >
          <Icon name="upload" size={32} style={{ opacity: 0.35, marginBottom: 10 }} />
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>No knowledge sources yet</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Click to upload a file, or use the buttons above</div>
        </div>
      ) : (
        <div style={{ borderRadius: 8, border: '1px solid var(--border)', overflow: 'auto' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Knowledge Name', 'Type', 'Usage Mode', 'Actions'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {knowledge.map((k) => (
                <tr key={k.id}>
                  <td style={{ fontWeight: 500 }}>{k.name}</td>
                  <td><Badge color="accent">{k.type}</Badge></td>
                  <td style={{ color: 'var(--text-secondary)' }}>{k.mode}</td>
                  <td>
                    <Button variant="danger" size="sm" onClick={() => remove(k.id)}>
                      <Icon name="trash" size={12} />Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AddURLModal  open={modal === 'url'}  onClose={() => setModal(null)} onAdd={addItem} />
      <AddTextModal open={modal === 'text'} onClose={() => setModal(null)} onAdd={addItem} />
      <AddFileModal open={modal === 'file'} onClose={() => setModal(null)} onAdd={addItem} />
    </div>
  )
}
