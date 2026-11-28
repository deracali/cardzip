import React, { useState } from 'react'
import {
  Store,
  Sparkles,
  Key,
  Bell,
  Check,
  Globe,
  RefreshCw,
  ExternalLink,
  Sliders
} from 'lucide-react'

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)
  const [storeUrl, setStoreUrl] = useState('urbanthread.myshopify.com')
  const [autoSync, setAutoSync] = useState(true)
  const [defaultTone, setDefaultTone] = useState('Streetwear')
  const [apiKey, setApiKey] = useState('')

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="settings-container">
      {/* Header */}
      <div className="settings-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Configure your Shopify integration, AI defaults, and API keys</p>
        </div>
        <button className="btn-save" onClick={handleSave}>
          {saved ? <Check size={16} /> : null}
          <span>{saved ? 'Saved Changes' : 'Save Changes'}</span>
        </button>
      </div>

      <div className="settings-grid">
        {/* Shopify Connection Card */}
        <div className="settings-card">
          <div className="card-header">
            <div className="card-title-group">
              <Store className="card-icon" size={18} />
              <h2 className="card-title">Shopify Connection</h2>
            </div>
            <span className="badge-connected">Connected</span>
          </div>
          <div className="card-body">
            <div className="form-group">
              <label className="form-label">Shopify Store URL</label>
              <div className="input-with-icon">
                <Globe size={16} className="input-icon" />
                <input
                  type="text"
                  value={storeUrl}
                  onChange={(e) => setStoreUrl(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            <div className="toggle-row">
              <div className="toggle-info">
                <span className="toggle-title">Auto-Sync Approved SKUs</span>
                <span className="toggle-desc">Automatically push optimized metadata when ready</span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={autoSync}
                  onChange={(e) => setAutoSync(e.target.checked)}
                />
                <span className="slider round"></span>
              </label>
            </div>
          </div>
        </div>

        {/* AI Suite Preferences */}
        <div className="settings-card">
          <div className="card-header">
            <div className="card-title-group">
              <Sparkles className="card-icon" size={18} />
              <h2 className="card-title">AI Engine Defaults</h2>
            </div>
          </div>
          <div className="card-body">
            <div className="form-group">
              <label className="form-label">Default Copy Tone</label>
              <select
                value={defaultTone}
                onChange={(e) => setDefaultTone(e.target.value)}
                className="form-select"
              >
                <option value="Streetwear">Streetwear</option>
                <option value="Minimalist">Minimalist</option>
                <option value="Luxury">Luxury</option>
                <option value="Casual">Casual</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Vision AI Tag Limit per Item</label>
              <input type="number" defaultValue={5} className="form-input" min={1} max={15} />
            </div>
          </div>
        </div>

        {/* API & Access Keys */}
        <div className="settings-card full-width">
          <div className="card-header">
            <div className="card-title-group">
              <Key className="card-icon" size={18} />
              <h2 className="card-title">API & Integrations</h2>
            </div>
          </div>
          <div className="card-body">
            <div className="form-group">
              <label className="form-label">API Secret Key</label>
              <div className="key-input-wrapper">
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="form-input key-input"
                />
                <button className="btn-key-action">Regenerate Key</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}