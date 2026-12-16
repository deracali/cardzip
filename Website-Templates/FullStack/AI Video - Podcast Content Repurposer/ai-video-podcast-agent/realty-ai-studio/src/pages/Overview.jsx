import React, { useEffect, useState } from 'react'
import { readAgentWorkspace, recordAgentActivity, writeAgentWorkspace } from '../services/workspace'

export default function Overview() {
  const [workspace, setWorkspace] = useState(readAgentWorkspace)
  const waiting = workspace.queue.filter((task) => ['Needs review', 'Queued'].includes(task.status)).length
  const running = workspace.queue.filter((task) => task.status === 'Running').length
  const approved = workspace.queue.filter((task) => task.status === 'Approved').length

  useEffect(() => {
    const refresh = () => setWorkspace(readAgentWorkspace())
    window.addEventListener('remixai:agent-workspace-updated', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('remixai:agent-workspace-updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const approve = (task) => {
    const queue = workspace.queue.map((item) => item.id === task.id ? { ...item, status: 'Approved', updatedAt: new Date().toISOString() } : item)
    writeAgentWorkspace({ ...workspace, queue })
    recordAgentActivity(`Approved: ${task.title}`, task.tenant)
    setWorkspace(readAgentWorkspace())
  }

  return (
    <section className="agent-overview">
      <header><span className="agent-eyebrow">REMIXAI OPS</span><h1>Agent overview</h1><p>Keep podcast processing, content review, and operator guardrails in one place.</p></header>
      <div className="agent-metrics">
        <Metric label="Waiting for review" value={waiting} />
        <Metric label="Running" value={running} />
        <Metric label="Approved today" value={approved} />
        <Metric label="Active agent" value={workspace.settings.activeAgent} />
      </div>
      <div className="agent-workspace-card">
        <div className="agent-overview-heading"><div><h2>Recent queue</h2><p>Review and update local demo tasks.</p></div><span className="agent-live-status"><i /> Local state</span></div>
        <div className="agent-overview-list">
          {workspace.queue.slice(0, 5).map((task) => <article className="agent-overview-task" key={task.id}>
            <div className="agent-overview-task-copy"><strong>{task.title}</strong><span>{task.tenant} · {task.task}</span></div>
            <span className={`agent-status agent-${task.status.toLowerCase().replace(/\s/g, '-')}`}>{task.status}</span>
            {task.status !== 'Approved' && <button className="agent-primary" onClick={() => approve(task)}>Approve</button>}
          </article>)}
          {!workspace.queue.length && <p className="agent-overview-empty">Queue is clear. New jobs will appear here.</p>}
        </div>
      </div>
      <p className="agent-footnote">These cards summarize this browser’s local demo data. They are not connected to a live AI model or production queue.</p>
    </section>
  )
}

function Metric({ label, value }) {
  return <article className="agent-workspace-card agent-metric"><span>{label}</span><strong>{value}</strong></article>
}
