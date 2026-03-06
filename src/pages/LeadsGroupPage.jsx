import { useState, useMemo, useCallback } from 'react'
import { Icon } from '../components/ui'
import { SEED_AGENTS, RESULT_FILTERS, generateGroupContacts } from '../lib/data'

// ── Constants ─────────────────────────────────────────────────────────────────
const PAGE_SIZE = 10

// ── Helpers ───────────────────────────────────────────────────────────────────
function resultMeta(id) {
  return RESULT_FILTERS.find((r) => r.id === id) || null
}

// ── Sub-components ────────────────────────────────────────────────────────────

/** Filter chip for result category */
function FilterChip({ filter, active, onClick }) {
  const colorMap = {
    success: { on: 'var(--success)',        bg: 'var(--success-light)',  border: 'var(--success)' },
    danger:  { on: 'var(--danger)',          bg: 'var(--danger-light)',   border: 'var(--danger)'  },
    warning: { on: 'var(--warning)',         bg: 'var(--warning-light)',  border: 'var(--warning)' },
    accent:  { on: 'var(--accent)',          bg: 'var(--accent-light)',   border: 'var(--accent)'  },
  }
  const c = colorMap[filter.color] || colorMap.accent
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '6px 13px', borderRadius: 99,
        border: `1.5px solid ${active ? c.border : 'var(--border)'}`,
        background: active ? c.bg : 'transparent',
        color: active ? c.on : 'var(--text-secondary)',
        fontSize: 12.5, fontWeight: active ? 700 : 500,
        cursor: 'pointer', transition: 'all .15s', fontFamily: 'inherit',
        whiteSpace: 'nowrap',
        boxShadow: active ? `0 0 0 3px ${c.bg}` : 'none',
      }}
    >
      <span style={{ fontSize: 13 }}>{filter.emoji}</span>
      {filter.label}
    </button>
  )
}

/** Result badge pill inside table rows */
function ResultBadge({ resultId }) {
  if (!resultId) return <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>—</span>
  const meta = resultMeta(resultId)
  if (!meta) return null
  const colorMap = {
    success: { color: 'var(--success)', bg: 'var(--success-light)' },
    danger:  { color: 'var(--danger)',  bg: 'var(--danger-light)'  },
    warning: { color: 'var(--warning)', bg: 'var(--warning-light)' },
    accent:  { color: 'var(--accent)',  bg: 'var(--accent-light)'  },
  }
  const c = colorMap[meta.color] || colorMap.accent
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 99,
      background: c.bg, color: c.color,
      fontSize: 11.5, fontWeight: 700, letterSpacing: '0.02em',
      whiteSpace: 'nowrap',
    }}>
      {meta.emoji} {meta.label}
    </span>
  )
}

/** Inline cell input */
function CellInput({ value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: '100%', padding: '7px 10px',
        background: focused ? 'var(--surface-elevated)' : 'var(--surface-hover)',
        border: `1.5px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 7, fontSize: 13, color: 'var(--text)',
        outline: 'none', fontFamily: 'inherit',
        boxShadow: focused ? '0 0 0 3px rgba(124,130,245,.10)' : 'none',
        transition: 'border-color .15s, box-shadow .15s, background .15s',
        minWidth: 0,
      }}
    />
  )
}

/** Agent select in row */
function AgentSelect({ value, onChange }) {
  const [focused, setFocused] = useState(false)
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: '100%', padding: '7px 28px 7px 10px',
        background: focused ? 'var(--surface-elevated)' : 'var(--surface-hover)',
        border: `1.5px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 7, fontSize: 13, color: value ? 'var(--text)' : 'var(--text-muted)',
        outline: 'none', fontFamily: 'inherit', cursor: 'pointer',
        boxShadow: focused ? '0 0 0 3px rgba(124,130,245,.10)' : 'none',
        transition: 'border-color .15s, box-shadow .15s, background .15s',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='%237b7f99' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 9px center',
        minWidth: 0,
      }}
    >
      <option value="">Select Agent</option>
      {SEED_AGENTS.map((a) => (
        <option key={a.id} value={a.id}>{a.name}</option>
      ))}
    </select>
  )
}

/** Result select in row */
function ResultSelect({ value, onChange }) {
  const [focused, setFocused] = useState(false)
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: '100%', padding: '7px 28px 7px 10px',
        background: focused ? 'var(--surface-elevated)' : 'var(--surface-hover)',
        border: `1.5px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 7, fontSize: 13, color: value ? 'var(--text)' : 'var(--text-muted)',
        outline: 'none', fontFamily: 'inherit', cursor: 'pointer',
        boxShadow: focused ? '0 0 0 3px rgba(124,130,245,.10)' : 'none',
        transition: 'border-color .15s, box-shadow .15s, background .15s',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='%237b7f99' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 9px center',
        minWidth: 0,
      }}
    >
      <option value="">Select Result</option>
      {RESULT_FILTERS.map((r) => (
        <option key={r.id} value={r.id}>{r.emoji} {r.label}</option>
      ))}
    </select>
  )
}

/** Pagination controls */
function Pagination({ page, totalPages, onPrev, onNext, onPage }) {
  if (totalPages <= 1) return null

  // Build page number array with ellipsis logic
  const pages = []
  const delta = 2
  const left  = page - delta
  const right = page + delta

  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || (p >= left && p <= right)) {
      pages.push(p)
    } else if (p === left - 1 || p === right + 1) {
      pages.push('…')
    }
  }

  const btnBase = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    minWidth: 34, height: 34, borderRadius: 7,
    border: '1.5px solid var(--border)',
    background: 'transparent', cursor: 'pointer',
    fontSize: 13, fontWeight: 600, fontFamily: 'inherit',
    transition: 'all .15s', color: 'var(--text-secondary)',
    padding: '0 4px',
  }

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 4,
      padding: '14px 18px',
      borderTop: '1px solid var(--border)',
      justifyContent: 'flex-end',
      flexWrap: 'wrap',
    }}>
      <button
        onClick={onPrev}
        disabled={page === 1}
        style={{
          ...btnBase,
          opacity: page === 1 ? 0.38 : 1,
          cursor: page === 1 ? 'not-allowed' : 'pointer',
        }}
        onMouseEnter={e => { if (page !== 1) e.currentTarget.style.background = 'var(--surface-hover)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
        aria-label="Previous page"
      >
        <Icon name="chevRight" size={14} style={{ transform: 'rotate(180deg)', pointerEvents: 'none' }} />
      </button>

      {pages.map((p, idx) =>
        p === '…' ? (
          <span key={`ell-${idx}`} style={{ color: 'var(--text-muted)', fontSize: 13, padding: '0 4px', lineHeight: 1 }}>…</span>
        ) : (
          <button
            key={p}
            onClick={() => onPage(p)}
            style={{
              ...btnBase,
              background: p === page ? 'var(--accent-gradient)' : 'transparent',
              borderColor: p === page ? 'transparent' : 'var(--border)',
              color: p === page ? '#fff' : 'var(--text-secondary)',
              boxShadow: p === page ? '0 2px 8px rgba(124,130,245,.35)' : 'none',
            }}
            onMouseEnter={e => { if (p !== page) e.currentTarget.style.background = 'var(--surface-hover)' }}
            onMouseLeave={e => { if (p !== page) e.currentTarget.style.background = 'transparent' }}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={onNext}
        disabled={page === totalPages}
        style={{
          ...btnBase,
          opacity: page === totalPages ? 0.38 : 1,
          cursor: page === totalPages ? 'not-allowed' : 'pointer',
        }}
        onMouseEnter={e => { if (page !== totalPages) e.currentTarget.style.background = 'var(--surface-hover)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
        aria-label="Next page"
      >
        <Icon name="chevRight" size={14} style={{ pointerEvents: 'none' }} />
      </button>
    </div>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function LeadsGroupPage({ group, onBack }) {
  // Contacts state — initialised from mock generator
  const [contacts, setContacts] = useState(() =>
    generateGroupContacts(group.id, Math.min(group.contacts, 80))
  )
  const [selectedAgent, setSelectedAgent] = useState('')
  const [activeFilter, setActiveFilter]   = useState(null) // result filter id | null
  const [page, setPage]                   = useState(1)

  // Filtered list
  const filtered = useMemo(() =>
    activeFilter
      ? contacts.filter((c) => c.result === activeFilter)
      : contacts,
    [contacts, activeFilter]
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage   = Math.min(page, totalPages)
  const pageSlice  = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  // Reset to page 1 when filter changes
  const handleFilter = (id) => {
    setActiveFilter((prev) => (prev === id ? null : id))
    setPage(1)
  }

  // Row mutations
  const updateRow = useCallback((id, patch) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    )
  }, [])

  const deleteRow = useCallback((id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id))
  }, [])

  const handleExport = () => {
    // Build CSV from current contacts
    const csv = [
      ['Name', 'Phone Number', 'Agent', 'Result'],
      ...contacts.map((c) => [
        c.name,
        c.phone,
        SEED_AGENTS.find((a) => a.id === c.agent)?.name || '',
        resultMeta(c.result)?.label || '',
      ]),
    ].map((row) => row.join(',')).join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url
    a.download = `${group.name}-leads.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="content-inner animate-fade-in">

      {/* ── Page header ── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', marginBottom: 24,
        flexWrap: 'wrap', gap: 14,
      }}>
        {/* Left: back + title */}
        <div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={onBack}
            style={{ gap: 6, paddingLeft: 8, marginBottom: 12 }}
          >
            <Icon name="chevRight" size={12} style={{ transform: 'rotate(180deg)' }} />
            Back to Groups
          </button>
          <h1 className="page-title" style={{ marginBottom: 4 }}>
            Group: <span className="gradient-text">{group.name}</span>
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>
            {filtered.length.toLocaleString()} of {contacts.length.toLocaleString()} contacts
            {activeFilter && (
              <span style={{
                marginLeft: 8, fontSize: 11.5, padding: '2px 9px', borderRadius: 99,
                background: 'var(--accent-light)', color: 'var(--accent)', fontWeight: 700,
              }}>
                filtered
              </span>
            )}
          </p>
        </div>

        {/* Right: agent selector + action buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {/* Agent dropdown */}
          <div style={{ position: 'relative' }}>
            <select
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              style={{
                padding: '9px 36px 9px 14px', borderRadius: 8,
                border: '1.5px solid var(--border)',
                background: 'var(--surface)',
                color: selectedAgent ? 'var(--text)' : 'var(--text-secondary)',
                fontSize: 13, fontWeight: 500, fontFamily: 'inherit',
                cursor: 'pointer', outline: 'none', minWidth: 180,
                appearance: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237b7f99' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
                transition: 'border-color .15s, box-shadow .15s',
              }}
              onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px rgba(124,130,245,.12)' }}
              onBlur={e  => { e.target.style.borderColor = 'var(--border)';  e.target.style.boxShadow = 'none' }}
            >
              <option value="">Choose an Agent</option>
              {SEED_AGENTS.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>

          <button
            className="btn btn-primary"
            style={{ gap: 7 }}
            disabled={!selectedAgent}
          >
            <Icon name="phone" size={14} />
            Start Calling
          </button>

          <button
            className="btn btn-ghost"
            style={{ gap: 7 }}
            onClick={handleExport}
          >
            <Icon name="leads" size={14} />
            Export Excel
          </button>
        </div>
      </div>

      {/* ── Filters ── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        marginBottom: 18, flexWrap: 'wrap',
      }}>
        <span style={{
          fontSize: 10.5, fontWeight: 700, color: 'var(--text-muted)',
          letterSpacing: '0.08em', textTransform: 'uppercase', marginRight: 4,
          flexShrink: 0,
        }}>
          Filter by result
        </span>
        {RESULT_FILTERS.map((f) => (
          <FilterChip
            key={f.id}
            filter={f}
            active={activeFilter === f.id}
            onClick={() => handleFilter(f.id)}
          />
        ))}
        {activeFilter && (
          <button
            onClick={() => { setActiveFilter(null); setPage(1) }}
            style={{
              padding: '6px 12px', borderRadius: 99, border: 'none',
              background: 'var(--surface-hover)', color: 'var(--text-muted)',
              fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
              transition: 'color .15s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            Clear
          </button>
        )}
      </div>

      {/* ── Table card ── */}
      <div className="card" style={{ overflow: 'hidden' }}>

        {/* Scrollable table wrapper for mobile */}
        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table className="app-table" style={{ minWidth: 700 }}>
            <thead>
              <tr>
                <th style={{ width: 40 }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                    #
                  </span>
                </th>
                <th>Name</th>
                <th>Phone Number</th>
                <th>Agent</th>
                <th>Result</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {pageSlice.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div style={{
                      textAlign: 'center', padding: '48px 24px',
                      color: 'var(--text-muted)', fontSize: 13.5,
                    }}>
                      <div style={{ fontSize: 28, marginBottom: 10 }}>🔍</div>
                      <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
                        No contacts match this filter
                      </div>
                      <div>Try selecting a different result category</div>
                    </div>
                  </td>
                </tr>
              ) : (
                pageSlice.map((row, idx) => (
                  <ContactRow
                    key={row.id}
                    row={row}
                    rowNumber={(safePage - 1) * PAGE_SIZE + idx + 1}
                    onUpdate={(patch) => updateRow(row.id, patch)}
                    onDelete={() => deleteRow(row.id)}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ── */}
        <Pagination
          page={safePage}
          totalPages={totalPages}
          onPrev={() => setPage((p) => Math.max(1, p - 1))}
          onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
          onPage={(p) => setPage(p)}
        />

        {/* Page info */}
        {totalPages > 1 && (
          <div style={{
            padding: '0 18px 14px',
            fontSize: 12, color: 'var(--text-muted)',
            textAlign: 'right',
          }}>
            Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Contact Row ───────────────────────────────────────────────────────────────
function ContactRow({ row, rowNumber, onUpdate, onDelete }) {
  const [localName,   setLocalName]   = useState(row.name)
  const [localPhone,  setLocalPhone]  = useState(row.phone)
  const [localAgent,  setLocalAgent]  = useState(row.agent  || '')
  const [localResult, setLocalResult] = useState(row.result || '')
  const [saved, setSaved] = useState(false)

  const isDirty =
    localName   !== row.name  ||
    localPhone  !== row.phone ||
    localAgent  !== (row.agent  || '') ||
    localResult !== (row.result || '')

  const handleUpdate = () => {
    onUpdate({ name: localName, phone: localPhone, agent: localAgent, result: localResult })
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  return (
    <tr style={{ transition: 'background .12s' }}>
      {/* Row number */}
      <td style={{ color: 'var(--text-muted)', fontSize: 12, width: 40, paddingRight: 8 }}>
        {rowNumber}
      </td>

      {/* Name */}
      <td style={{ minWidth: 150 }}>
        <CellInput
          value={localName}
          onChange={setLocalName}
          placeholder="Contact name"
        />
      </td>

      {/* Phone */}
      <td style={{ minWidth: 145 }}>
        <CellInput
          value={localPhone}
          onChange={setLocalPhone}
          placeholder="Phone number"
        />
      </td>

      {/* Agent */}
      <td style={{ minWidth: 160 }}>
        <AgentSelect value={localAgent} onChange={setLocalAgent} />
      </td>

      {/* Result */}
      <td style={{ minWidth: 155 }}>
        {localResult && !isDirty ? (
          <ResultBadge resultId={localResult} />
        ) : (
          <ResultSelect value={localResult} onChange={setLocalResult} />
        )}
      </td>

      {/* Actions */}
      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
        <div style={{ display: 'inline-flex', gap: 6 }}>
          <button
            className={`btn btn-sm ${saved ? 'btn-success' : 'btn-secondary'}`}
            onClick={handleUpdate}
            style={{ gap: 5, minWidth: 72 }}
          >
            <Icon name={saved ? 'check' : 'save'} size={12} />
            {saved ? 'Saved' : 'Update'}
          </button>
          <button
            className="btn btn-sm btn-danger"
            onClick={onDelete}
            style={{ gap: 5 }}
          >
            <Icon name="trash" size={12} />
            Delete
          </button>
        </div>
      </td>
    </tr>
  )
}
