import React, { useState } from 'react'
import {
  Key,
  Plus,
  Copy,
  Check,
  Eye,
  EyeOff,
  Trash2,
  Shield,
  RefreshCw,
  Globe,
  Radio,
  ExternalLink
} from 'lucide-react'


const apiKeysList = [
  {
    id: 'key-01',
    name: 'Production Ingress Token',
    prefix: 'rx_live_8910...',
    fullKey: 'rx_live_891029384710928374102938',
    created: 'Aug 12, 2026',
    environment: 'Production',
    scopes: ['read', 'write', 'dispatch'],
    lastUsed: 'Just now'
  },
  {
    id: 'key-02',
    name: 'Staging / QA Runner',
    prefix: 'rx_test_3310...',
    fullKey: 'rx_test_331092837410293847102931',
    created: 'Jul 28, 2026',
    environment: 'Staging',
    scopes: ['read', 'dispatch'],
    lastUsed: '14 mins ago'
  },
  {
    id: 'key-03',
    name: 'Zapier Webhook Integration',
    prefix: 'rx_live_0019...',
    fullKey: 'rx_live_001928374102938471029382',
    created: 'Jun 04, 2026',
    environment: 'Production',
    scopes: ['read'],
    lastUsed: '2 days ago'
  }
]

export default function ApiKeysPage() {
  const [visibleKeys, setVisibleKeys] = useState({})
  const [copiedKeyId, setCopiedKeyId] = useState(null)

  const toggleVisibility = (id) => {
    setVisibleKeys((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleCopy = (id, keyText) => {
    setCopiedKeyId(id)
    setTimeout(() => setCopiedKeyId(null), 2000)
  }

  return (
    <div className="dashboard-page apikeys-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-left">
          <h1 className="page-title">API Keys &amp; Developer Access</h1>
          <p className="page-subtitle">
            Create, revoke, and scope access tokens used for tenant operations and model execution endpoints.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <ExternalLink size={14} />
            <span>Developer Docs</span>
          </button>
          <button className="btn-primary">
            <Plus size={14} />
            <span>Create New API Key</span>
          </button>
        </div>
      </header>

      {/* Main Keys Table Container */}
      <section className="keys-card">
        <div className="card-block-header">
          <div>
            <h3 className="card-block-title">Active API Tokens</h3>
            <p className="section-card-subtitle">
              Keep secret keys confidential. Do not expose live production credentials in client-side code repositories.
            </p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="keys-table">
            <thead>
              <tr>
                <th>TOKEN NAME</th>
                <th>ENVIRONMENT</th>
                <th>KEY SECRET</th>
                <th>SCOPES</th>
                <th>LAST USED</th>
                <th className="text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {apiKeysList.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="key-name-block">
                      <Key size={14} className="text-amber" />
                      <div>
                        <span className="key-title">{item.name}</span>
                        <span className="key-date">Created {item.created}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className={`env-tag env-${item.environment.toLowerCase()}`}>
                      {item.environment}
                    </span>
                  </td>

                  <td>
                    <div className="secret-display font-mono">
                      <span>
                        {visibleKeys[item.id] ? item.fullKey : item.prefix}
                      </span>
                      <button
                        className="btn-icon-inline"
                        onClick={() => toggleVisibility(item.id)}
                        aria-label="Toggle Key Visibility"
                      >
                        {visibleKeys[item.id] ? <EyeOff size={13} /> : <Eye size={13} />}
                      </button>
                    </div>
                  </td>

                  <td>
                    <div className="scopes-wrapper">
                      {item.scopes.map((scope) => (
                        <span key={scope} className="scope-pill">
                          {scope}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="text-muted">{item.lastUsed}</td>

                  <td className="text-right">
                    <div className="actions-cell">
                      <button
                        className="btn-icon"
                        onClick={() => handleCopy(item.id, item.fullKey)}
                        aria-label="Copy Key"
                      >
                        {copiedKeyId === item.id ? (
                          <Check size={13} className="text-green" />
                        ) : (
                          <Copy size={13} />
                        )}
                      </button>
                      <button className="btn-icon text-red" aria-label="Revoke Key">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Webhook Destinations Card */}
      <section className="keys-card margin-top-20">
        <div className="card-top-bar">
          <div>
            <h3 className="card-block-title">Outbound Webhook Endpoints</h3>
            <p className="section-card-subtitle">Receive real-time HTTP callbacks when processing jobs complete or fail</p>
          </div>
          <button className="btn-secondary btn-sm">
            <Plus size={13} /> Add Webhook
          </button>
        </div>

        <div className="webhook-list">
          <div className="webhook-item">
            <div className="webhook-info">
              <Globe size={16} className="text-amber" />
              <div>
                <span className="webhook-url font-mono">https://api.yourdomain.com/v1/webhooks/processing</span>
                <p className="webhook-events">Listening for: <code className="code-inline">job.completed</code>, <code className="code-inline">job.failed</code></p>
              </div>
            </div>
            <div className="webhook-actions">
              <span className="live-pill"><span className="live-dot"></span> ACTIVE</span>
              <button className="btn-secondary btn-sm"><RefreshCw size={12} /> Test Ping</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}