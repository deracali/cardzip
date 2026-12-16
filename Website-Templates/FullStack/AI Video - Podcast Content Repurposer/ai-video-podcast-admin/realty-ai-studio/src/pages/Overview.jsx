import React, { useEffect, useState } from 'react'
import { readWorkspace, recordAudit, writeWorkspace } from '../services/workspace'

export default function Overview() {
  const [workspace, setWorkspace] = useState(readWorkspace)
  const review = workspace.assets.filter((asset) => ['Review', 'Flagged'].includes(asset.status))
  const processing = workspace.jobs.filter((job) => ['Queued', 'Processing'].includes(job.status))
  const activeTenants = workspace.tenants.filter((tenant) => tenant.status === 'Active')

  useEffect(() => {
    const refresh = () => setWorkspace(readWorkspace())
    window.addEventListener('remixai:admin-workspace-updated', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('remixai:admin-workspace-updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const approve = (asset) => {
    const assets = workspace.assets.map((item) => item.id === asset.id ? { ...item, status: 'Approved' } : item)
    writeWorkspace({ ...workspace, assets })
    recordAudit(`Approved ${asset.title}`, asset.tenant)
    setWorkspace(readWorkspace())
  }

  return (
    <section className="workspace-page">
      <header className="workspace-heading"><div><h1>Platform overview</h1><p>Review current demo creator activity, content, and processing work.</p></div></header>
      <div className="workspace-grid">
        <Metric label="Active creators" value={activeTenants.length} />
        <Metric label="Jobs in queue" value={processing.length} />
        <Metric label="Assets to review" value={review.length} />
        <Metric label="Active AI models" value={workspace.models.filter((model) => model.status === 'Active').length} />
      </div>
      <section className="workspace-card">
        <div className="admin-overview-heading"><div><h2>Content moderation</h2><p>Approve or flag generated assets for creator review.</p></div><span>{review.length} open</span></div>
        <div className="admin-overview-list">
          {review.map((asset) => <article className="admin-overview-row" key={asset.id}>
            <div className="admin-overview-copy"><strong>{asset.title}</strong><span>{asset.tenant} · {asset.type} · score {asset.score}</span></div>
            <span className={`workspace-status status-${asset.status.toLowerCase()}`}>{asset.status}</span>
            <button type="button" className="btn-secondary" onClick={() => approve(asset)}>Approve</button>
          </article>)}
          {!review.length && <p className="workspace-footnote">All assets have been reviewed.</p>}
        </div>
      </section>
      <section className="workspace-card">
        <div className="admin-overview-heading"><div><h2>Processing jobs</h2><p>Current local demo queue.</p></div><span>{workspace.jobs.length} total</span></div>
        <div className="admin-overview-list">
          {workspace.jobs.slice(0, 5).map((job) => <article className="admin-overview-row" key={job.id}>
            <div className="admin-overview-copy"><strong>{job.title}</strong><span>{job.tenant} · {job.type}</span></div>
            <span className={`workspace-status status-${job.status.toLowerCase()}`}>{job.status}{job.progress ? ` · ${job.progress}%` : ''}</span>
          </article>)}
        </div>
      </section>
      <p className="workspace-footnote">Dashboard counts come from this browser’s local demo data, not a production service.</p>
    </section>
  )
}

function Metric({ label, value }) {
  return <article className="workspace-card workspace-stat"><span>{label}</span><strong>{value}</strong></article>
}
