import { useState } from 'react'
import { SEED_AGENTS } from '../lib/data'

export function useAgents() {
  const [agents, setAgents] = useState(SEED_AGENTS)

  const addAgent = (name) => {
    const id = `agent_${Date.now().toString(36)}`
    setAgents((prev) => [
      ...prev,
      { id, name, language: 'en', phone: 'N/A', status: false, firstMessage: '', prompt: '', knowledge: [] },
    ])
  }

  const toggleStatus = (id) => {
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, status: !a.status } : a)))
  }

  const updateAgent = (id, patch) => {
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)))
  }

  const deleteAgent = (id) => {
    setAgents((prev) => prev.filter((a) => a.id !== id))
  }

  return { agents, addAgent, toggleStatus, updateAgent, deleteAgent }
}
