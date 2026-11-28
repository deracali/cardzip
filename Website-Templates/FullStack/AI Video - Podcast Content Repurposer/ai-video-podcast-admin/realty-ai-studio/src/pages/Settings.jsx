import React, { useState } from 'react'
import {
  Sliders,
  Key,
  Shield,
  Bell,
  Globe,
  Save,
  Copy,
  Check,
  Eye,
  EyeOff,
  Trash2,
  Plus
} from 'lucide-react'


export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general')
  const [showApiKey, setShowApiKey] = useState(false)
  const [copied, setCopied] = useState(false)

  const apiKey = 'rx_live_99841029384710928374102938'

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="dashboard-page settings-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-left">
          <h1 className="page-title">Workspace Settings</h1>
          <p className="page-subtitle">
            Configure system parameters, API secrets, security policies, and team permissions.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <Save size={14} />
            <span>Save Preferences</span>
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="tab-navigation-bar">
        <div className="tab-buttons">
          <button
            className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            <Globe size={14} /> General &amp; Region
          </button>
          <button
            className={`tab-btn ${activeTab === 'api' ? 'active' : ''}`}
            onClick={() => setActiveTab('api')}
          >
            <Key size={14} /> API Keys &amp; Webhooks
          </button>
          <button
            className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <Shield size={14} /> Security &amp; Audit
          </button>
          <button
            className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <Bell size={14} /> Alerts &amp; Webhooks
          </button>
        </div>
      </div>

      {/* Tab Panels */}
      <div className="settings-content-wrapper">
        {activeTab === 'general' && (
          <div className="settings-section-card">
            <h3 className="card-block-title">Organization Settings</h3>
            <p className="section-card-subtitle">Manage workspace identification and primary hosting regions</p>

            <div className="settings-form-grid">
              <div className="form-group">
                <label className="form-label">Workspace Name</label>
                <input type="text" className="form-input" defaultValue="RemixAI Control Plane" />
              </div>

              <div className="form-group">
                <label className="form-label">Primary Cloud Region</label>
                <select className="form-select" defaultValue="us-east-1">
                  <option value="us-east-1">us-east-1 (N. Virginia)</option>
                  <option value="eu-west-1">eu-west-1 (Ireland)</option>
                  <option value="ap-southeast-1">ap-southeast-1 (Singapore)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Telemetry Retention Period</label>
                <select className="form-select" defaultValue="90">
                  <option value="30">30 Days</option>
                  <option value="90">90 Days (SOC2 Standard)</option>
                  <option value="365">365 Days (Enterprise Compliance)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="settings-section-card">
            <div className="card-top-bar">
              <div>
                <h3 className="card-block-title">Production API Keys</h3>
                <p className="section-card-subtitle">Secrets used for routing and model execution integration</p>
              </div>
              <button className="btn-secondary btn-sm">
                <Plus size={13} /> Generate New Key
              </button>
            </div>

            <div className="api-key-box">
              <div className="api-key-info">
                <span className="key-label">Primary Live Key</span>
                <span className="font-mono key-value">
                  {showApiKey ? apiKey : 'rx_live_**************************'}
                </span>
              </div>
              <div className="api-key-actions">
                <button className="btn-icon" onClick={() => setShowApiKey(!showApiKey)}>
                  {showApiKey ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button className="btn-icon" onClick={handleCopy}>
                  {copied ? <Check size={14} className="text-green" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="settings-section-card">
            <h3 className="card-block-title">Access &amp; Authentication Control</h3>
            <p className="section-card-subtitle">Enforce security policies for team members</p>

            <div className="toggles-group margin-top-16">
              <div className="toggle-row">
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
                <div>
                  <span className="toggle-label">Require Multi-Factor Authentication (MFA)</span>
                  <p className="param-help">Enforce 2FA for all workspace administrators</p>
                </div>
              </div>

              <div className="toggle-row">
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
                <div>
                  <span className="toggle-label">IP Whitelisting</span>
                  <p className="param-help">Restrict admin console access to specified CIDR blocks</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="settings-section-card">
            <h3 className="card-block-title">System Alert Destinations</h3>
            <p className="section-card-subtitle">Configure notification channels for outage and quota alerts</p>

            <div className="settings-form-grid">
              <div className="form-group">
                <label className="form-label">Slack Webhook URL</label>
                <input type="text" className="form-input font-mono" placeholder="https://hooks.slack.com/services/..." />
              </div>
              <div className="form-group">
                <label className="form-label">PagerDuty Integration Key</label>
                <input type="text" className="form-input font-mono" placeholder="pd_live_secret_key" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}