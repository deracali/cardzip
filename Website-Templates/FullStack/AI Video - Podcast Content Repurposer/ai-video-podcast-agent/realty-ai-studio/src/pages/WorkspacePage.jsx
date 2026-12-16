import React, { useEffect, useState } from 'react'
import { readAgentWorkspace, recordAgentActivity, writeAgentWorkspace } from '../services/workspace'

const pageMeta = {
  'Clip Queue': ['Clip review queue', 'Review work assigned to the clip-finding agent.'],
  'Prompt Studio': ['Prompt studio', 'Tune agent instructions and save versions in this browser.'],
  'Guardrails': ['Safety guardrails', 'Choose review thresholds and publishing safeguards.'],
  'Activity Log': ['Agent activity', 'Review recent agent and operator actions.'],
}

export default function WorkspacePage({ page }) {
  const [workspace, setWorkspace] = useState(readAgentWorkspace)
  const [notice, setNotice] = useState('')
  const [testInput, setTestInput] = useState('')
  const [testResult, setTestResult] = useState('')
  const meta = pageMeta[page]

  useEffect(() => {
    const refresh = () => setWorkspace(readAgentWorkspace())
    window.addEventListener('remixai:agent-workspace-updated', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('remixai:agent-workspace-updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const update = (patch, action, target = page) => {
    const next = { ...workspace, ...patch }
    writeAgentWorkspace(next)
    recordAgentActivity(action, target)
    setWorkspace(readAgentWorkspace())
    setNotice('Saved locally in this browser.')
  }

  const updateTask = (task, status) => {
    const queue = workspace.queue.map((item) => item.id === task.id ? { ...item, status, updatedAt: new Date().toISOString() } : item)
    update({ queue }, `${status}: ${task.title}`, task.tenant)
  }

  const runPromptPreview = (event) => {
    event.preventDefault()
    if (!testInput.trim()) {
      setTestResult('Add an example transcript excerpt to preview the current prompt.')
      return
    }
    setTestResult(`Demo preview (no model call): “${testInput.trim().slice(0, 180)}${testInput.trim().length > 180 ? '…' : ''}”`)
  }

  if (page === 'Clip Queue') {
    return (
      <WorkspaceFrame title={meta[0]} description={meta[1]} notice={notice}>
        <div className="agent-workspace-list">
          {workspace.queue.map((task) => <article className="agent-workspace-card" key={task.id}>
            <div className="agent-card-heading"><div><span className="agent-eyebrow">{task.tenant} · {task.priority} priority</span><h2>{task.title}</h2><p>{task.task}</p></div><span className={`agent-status agent-${task.status.toLowerCase().replace(/\s/g, '-')}`}>{task.status}</span></div>
            <div className="agent-actions">
              {task.status !== 'Approved' && <button className="agent-primary" onClick={() => updateTask(task, 'Approved')}>Approve</button>}
              {task.status !== 'Needs review' && <button onClick={() => updateTask(task, 'Needs review')}>Request review</button>}
              {task.status !== 'Paused' && <button onClick={() => updateTask(task, 'Paused')}>Pause</button>}
              {task.status === 'Paused' && <button onClick={() => updateTask(task, 'Queued')}>Resume</button>}
            </div>
          </article>)}
          {!workspace.queue.length && <div className="agent-workspace-card">Queue is clear. New jobs will appear here.</div>}
        </div>
      </WorkspaceFrame>
    )
  }

  if (page === 'Prompt Studio') {
    return (
      <WorkspaceFrame title={meta[0]} description={meta[1]} notice={notice}>
        <form className="agent-workspace-card agent-form" onSubmit={(event) => { event.preventDefault(); update({ settings: { ...workspace.settings, clipPrompt: workspace.settings.clipPrompt, copyPrompt: workspace.settings.copyPrompt } }, 'Saved agent prompts') }}>
          <label>ClipFinder AI instructions<textarea value={workspace.settings.clipPrompt} onChange={(event) => setWorkspace({ ...workspace, settings: { ...workspace.settings, clipPrompt: event.target.value } })} rows="5" /></label>
          <label>Copywriter AI instructions<textarea value={workspace.settings.copyPrompt} onChange={(event) => setWorkspace({ ...workspace, settings: { ...workspace.settings, copyPrompt: event.target.value } })} rows="5" /></label>
          <div className="agent-actions"><button type="submit" className="agent-primary">Save prompts</button><button type="button" onClick={() => { setTestResult(''); setTestInput('') }}>Reset preview</button></div>
        </form>
        <form className="agent-workspace-card agent-form" onSubmit={runPromptPreview}>
          <h2>Prompt preview</h2><p>Preview displays the input excerpt only; it does not call an AI provider.</p>
          <label>Transcript excerpt<textarea value={testInput} onChange={(event) => setTestInput(event.target.value)} rows="3" placeholder="Paste a short example..." /></label>
          <button type="submit" className="agent-primary">Preview prompt</button>
          {testResult && <div className="agent-preview">{testResult}</div>}
        </form>
      </WorkspaceFrame>
    )
  }

  if (page === 'Guardrails') {
    const settings = workspace.settings
    const change = (patch) => update({ settings: { ...settings, ...patch } }, 'Updated agent guardrails')
    return (
      <WorkspaceFrame title={meta[0]} description={meta[1]} notice={notice}>
        <div className="agent-workspace-card agent-form">
          <label>Active agent<select value={settings.activeAgent} onChange={(event) => change({ activeAgent: event.target.value })}><option>ClipFinder AI</option><option>Copywriter AI</option><option>Transcript QA</option></select></label>
          <label className="agent-check"><input type="checkbox" checked={settings.requireReview} onChange={(event) => change({ requireReview: event.target.checked })} /> Require human review before publishing</label>
          <label className="agent-check"><input type="checkbox" checked={settings.autoApprove} onChange={(event) => change({ autoApprove: event.target.checked })} /> Allow high-score drafts to be auto-approved</label>
          <label>Minimum score for auto-approval: <strong>{settings.minimumScore}</strong><input type="range" min="50" max="100" step="1" value={settings.minimumScore} onChange={(event) => change({ minimumScore: Number(event.target.value) })} /></label>
          <label>Maximum tokens per request<input type="number" min="1000" max="32000" step="500" value={settings.maxTokens} onChange={(event) => change({ maxTokens: Number(event.target.value) })} /></label>
          <p>Guardrails are configuration examples only; they do not enforce server-side controls.</p>
        </div>
      </WorkspaceFrame>
    )
  }

  return (
    <WorkspaceFrame title={meta[0]} description={meta[1]} notice={notice}>
      <div className="agent-workspace-list">
        {workspace.activity.map((event) => <article className="agent-workspace-card agent-event" key={event.id}><span className="agent-event-dot" /><div><strong>{event.action}</strong><p>{event.target} · {new Date(event.createdAt).toLocaleString()}</p></div></article>)}
      </div>
    </WorkspaceFrame>
  )
}

function WorkspaceFrame({ title, description, notice, children }) {
  return <section className="agent-workspace"><header><span className="agent-eyebrow">REMIXAI OPS</span><h1>{title}</h1><p>{description}</p></header>{notice && <div className="agent-notice">{notice}</div>}{children}<p className="agent-footnote">Changes live in this browser’s localStorage. Connect an authenticated backend and AI provider before production use.</p></section>
}
