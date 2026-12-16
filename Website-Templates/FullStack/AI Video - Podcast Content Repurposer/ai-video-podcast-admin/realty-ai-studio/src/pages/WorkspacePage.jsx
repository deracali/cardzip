import React, { useEffect, useMemo, useState } from 'react'
import { readWorkspace, recordAudit, writeWorkspace } from '../services/workspace'

const pageConfig = {
  'Content Review': { title: 'Content review', description: 'Review generated media and creator submissions before they go live.', collection: 'assets', columns: ['title', 'tenant', 'type', 'score', 'status'] },
  'Processing Queue': { title: 'Processing queue', description: 'Monitor transcription, clip extraction, and content generation jobs.', collection: 'jobs', columns: ['title', 'tenant', 'type', 'progress', 'status'] },
  'Creator Management': { title: 'Creator management', description: 'Manage creator workspaces, plans, and access status.', collection: 'tenants', columns: ['name', 'owner', 'plan', 'projects', 'status'] },
  'Model Registry': { title: 'Model registry', description: 'Configure model providers and review their current operating status.', collection: 'models', columns: ['name', 'provider', 'model', 'budget', 'status'] },
  'Integrations': { title: 'Integrations & API keys', description: 'Manage service keys and connected publishing or transcription providers.', collection: 'keys', columns: ['name', 'prefix', 'scope', 'createdAt', 'status'] },
  'Usage & Billing': { title: 'Usage & billing', description: 'Review plan distribution and local demo usage.', collection: 'tenants', columns: ['name', 'owner', 'plan', 'projects', 'status'] },
  'Audit Log': { title: 'Audit log', description: 'Review administrative changes recorded in this browser.', collection: 'audit', columns: ['action', 'actor', 'target', 'createdAt'] },
}

export default function WorkspacePage({ page }) {
  const config = pageConfig[page]
  const [workspace, setWorkspace] = useState(readWorkspace)
  const [newName, setNewName] = useState('')
  const [newKeyName, setNewKeyName] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const refresh = () => setWorkspace(readWorkspace())
    window.addEventListener('remixai:admin-workspace-updated', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('remixai:admin-workspace-updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const rows = config ? workspace[config.collection] || [] : []
  const totals = useMemo(() => ({
    creators: workspace.tenants.length,
    jobs: workspace.jobs.length,
    review: workspace.assets.filter((asset) => ['Review', 'Flagged'].includes(asset.status)).length,
    models: workspace.models.filter((model) => model.status === 'Active').length,
  }), [workspace])

  if (!config) {
    return (
      <section className="workspace-page">
        <PageHeading title="Platform settings" description="Set platform guardrails and support defaults for the demo workspace." />
        <div className="workspace-card settings-form">
          <label><input type="checkbox" checked={workspace.settings.moderationRequired} onChange={(event) => updateSetting('moderationRequired', event.target.checked)} /> Require human review before publishing</label>
          <label><input type="checkbox" checked={workspace.settings.autoApproveHighScore} onChange={(event) => updateSetting('autoApproveHighScore', event.target.checked)} /> Allow automatic approval for high scoring drafts</label>
          <label>Default retention (days)<input type="number" min="1" value={workspace.settings.retentionDays} onChange={(event) => updateSetting('retentionDays', Number(event.target.value))} /></label>
          <label>Support email<input value={workspace.settings.supportEmail} onChange={(event) => updateSetting('supportEmail', event.target.value)} /></label>
          {notice && <p className="workspace-notice">{notice}</p>}
        </div>
        <div className="workspace-grid">
          {Object.entries(totals).map(([label, value]) => <div className="workspace-card workspace-stat" key={label}><span>{label}</span><strong>{value}</strong></div>)}
        </div>
      </section>
    )
  }

  function updateSetting(key, value) {
    const next = { ...workspace, settings: { ...workspace.settings, [key]: value } }
    writeWorkspace(next)
    recordAudit(`Updated setting: ${key}`, String(value))
    setWorkspace(next)
    setNotice('Setting saved in this browser.')
  }

  function updateStatus(item, nextStatus) {
    const next = { ...workspace, [config.collection]: rows.map((row) => row.id === item.id ? { ...row, status: nextStatus } : row) }
    writeWorkspace(next)
    recordAudit(`${nextStatus} ${item.title || item.name || item.id}`, page)
    setWorkspace(next)
  }

  function addCreator(event) {
    event.preventDefault()
    const name = newName.trim()
    if (!name) return
    const next = { ...workspace, tenants: [{ id: `tenant-${Date.now()}`, name, owner: 'New creator', plan: 'Starter', status: 'Active', projects: 0, createdAt: new Date().toISOString().slice(0, 10) }, ...workspace.tenants] }
    writeWorkspace(next)
    recordAudit('Created creator workspace', name)
    setWorkspace(next)
    setNewName('')
    setNotice(`${name} added to this browser’s demo workspace.`)
  }

  function addDemoKey(event) {
    event.preventDefault()
    const name = newKeyName.trim()
    if (!name) return
    const next = { ...workspace, keys: [{ id: `key-${Date.now()}`, name, prefix: 'rk_demo_••••local', scope: 'Read only', status: 'Active', createdAt: new Date().toISOString().slice(0, 10) }, ...workspace.keys] }
    writeWorkspace(next)
    recordAudit('Created masked demo integration key', name)
    setWorkspace(next)
    setNewKeyName('')
    setNotice(`${name} added. No usable secret was generated or saved.`)
  }

  function exportRows() {
    const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${config.collection}-export.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="workspace-page">
      <PageHeading title={config.title} description={config.description} />
      {page === 'Creator Management' && <form className="workspace-add-form" onSubmit={addCreator}><input aria-label="Creator workspace name" value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="New creator workspace name" /><button className="btn-primary" type="submit">Add creator</button></form>}
      {page === 'Integrations' && <form className="workspace-add-form" onSubmit={addDemoKey}><input aria-label="API key label" value={newKeyName} onChange={(event) => setNewKeyName(event.target.value)} placeholder="New demo key label" /><button className="btn-primary" type="submit">Add demo key</button></form>}
      {page === 'Usage & Billing' && <div className="workspace-grid">{['Starter', 'Creator', 'Studio'].map((plan) => <div className="workspace-card workspace-stat" key={plan}><span>{plan} plan</span><strong>{workspace.tenants.filter((tenant) => tenant.plan === plan).length}</strong></div>)}</div>}
      {notice && <p className="workspace-notice">{notice}</p>}
      <div className="workspace-table-wrap">
        <div className="workspace-table-toolbar"><span>{rows.length} records · saved locally</span><button className="btn-secondary" type="button" onClick={exportRows}>Export JSON</button></div>
        <table className="workspace-table">
          <thead><tr>{config.columns.map((column) => <th key={column}>{column}</th>)}          {['Content Review', 'Processing Queue', 'Creator Management', 'Model Registry', 'Integrations'].includes(page) && <th>Actions</th>}</tr></thead>
          <tbody>{rows.map((item) => <tr key={item.id}>
            {config.columns.map((column) => <td key={column}>{column === 'status' ? <span className={`workspace-status status-${String(item[column]).toLowerCase()}`}>{item[column]}</span> : column === 'progress' ? `${item[column]}%` : item[column]}</td>)}
            {['Content Review', 'Processing Queue', 'Creator Management', 'Model Registry', 'Integrations'].includes(page) && <td className="workspace-actions">
              {page === 'Content Review' && <><button onClick={() => updateStatus(item, 'Approved')}>Approve</button><button onClick={() => updateStatus(item, 'Flagged')}>Flag</button></>}
              {page === 'Processing Queue' && <><button onClick={() => updateStatus(item, 'Processing')}>Retry</button><button onClick={() => updateStatus(item, 'Paused')}>Pause</button></>}
              {page === 'Creator Management' && <button onClick={() => updateStatus(item, item.status === 'Suspended' ? 'Active' : 'Suspended')}>{item.status === 'Suspended' ? 'Restore' : 'Suspend'}</button>}
              {page === 'Model Registry' && <button onClick={() => updateStatus(item, item.status === 'Active' ? 'Paused' : 'Active')}>{item.status === 'Active' ? 'Pause' : 'Activate'}</button>}
              {page === 'Integrations' && item.status !== 'Revoked' && <button onClick={() => updateStatus(item, 'Revoked')}>Revoke</button>}
            </td>}
          </tr>)}</tbody>
        </table>
        {!rows.length && <div className="workspace-empty">Nothing here yet.</div>}
      </div>
      <p className="workspace-footnote">Changes are stored only in this browser using localStorage. Connect an authenticated backend before using this console for real moderation, billing, or credentials.</p>
    </section>
  )
}

function PageHeading({ title, description }) {
  return <header className="workspace-heading"><div><h1>{title}</h1><p>{description}</p></div></header>
}
