import React, { useState } from 'react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general')

  // Form State
  const [profile, setProfile] = useState({
    orgName: 'LexVault Legal AI',
    workspaceDomain: 'lexvault.app/org/legal-ai',
    primaryEmail: 'admin@lexvault.app',
    timezone: 'UTC-05:00 (Eastern Time)',
  })

  const [aiPreferences, setAiPreferences] = useState({
    autoDrafting: true,
    confidenceThreshold: 85,
    autoAttachAuditReports: false,
    aiModel: 'GPT-4o Enterprise (Default)',
  })

  const [notifications, setNotifications] = useState({
    emailApprovals: true,
    weeklyDigest: false,
    slackAlerts: true,
  })

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value })
  }

  return (
    <div className="settings-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings & Governance</h1>
          <p className="page-subtitle">
            Configure organization settings, AI auto-drafting parameters, and notification alerts
          </p>
        </div>
        <button className="btn-save">Save Changes</button>
      </div>

      {/* Main Layout: Tabs Sidebar + Content Panel */}
      <div className="settings-container">
        {/* Navigation Tabs */}
        <div className="settings-tabs">
          <button
            className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            General & Org
          </button>
          <button
            className={`tab-btn ${activeTab === 'ai' ? 'active' : ''}`}
            onClick={() => setActiveTab('ai')}
          >
            AI Engine Config
          </button>
          <button
            className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            Notifications
          </button>
          <button
            className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            Security & API Keys
          </button>
        </div>

        {/* Content Panel */}
        <div className="settings-card">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="settings-section">
              <h3 className="section-title">Organization Profile</h3>
              <p className="section-desc">Manage workspace details and contact info.</p>

              <div className="form-group">
                <label>Organization Name</label>
                <input
                  type="text"
                  name="orgName"
                  value={profile.orgName}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="form-group">
                <label>Workspace Subdomain</label>
                <input
                  type="text"
                  name="workspaceDomain"
                  value={profile.workspaceDomain}
                  onChange={handleProfileChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label>Primary Admin Email</label>
                  <input
                    type="email"
                    name="primaryEmail"
                    value={profile.primaryEmail}
                    onChange={handleProfileChange}
                  />
                </div>
                <div className="form-group flex-1">
                  <label>Timezone</label>
                  <select
                    name="timezone"
                    value={profile.timezone}
                    onChange={handleProfileChange}
                  >
                    <option>UTC-05:00 (Eastern Time)</option>
                    <option>UTC+00:00 (London, GMT)</option>
                    <option>UTC+01:00 (West Africa Time)</option>
                    <option>UTC-08:00 (Pacific Time)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* AI Engine Settings */}
          {activeTab === 'ai' && (
            <div className="settings-section">
              <h3 className="section-title">AI Engine & Auto-Drafting Parameters</h3>
              <p className="section-desc">
                Adjust confidence thresholds and automation behavior for incoming RFPs.
              </p>

              <div className="form-group">
                <label>Default LLM Model</label>
                <select
                  value={aiPreferences.aiModel}
                  onChange={(e) =>
                    setAiPreferences({ ...aiPreferences, aiModel: e.target.value })
                  }
                >
                  <option>GPT-4o Enterprise (Default)</option>
                  <option>Claude 3.5 Sonnet (High Legal Precision)</option>
                  <option>Fine-Tuned Llama 3 (On-Prem / Private)</option>
                </select>
              </div>

              <div className="form-group">
                <div className="label-with-value">
                  <label>Minimum AI Match Confidence Threshold</label>
                  <span className="slider-value">{aiPreferences.confidenceThreshold}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="98"
                  value={aiPreferences.confidenceThreshold}
                  onChange={(e) =>
                    setAiPreferences({
                      ...aiPreferences,
                      confidenceThreshold: Number(e.target.value),
                    })
                  }
                />
                <span className="field-hint">
                  Questions matching below this score will automatically flag for manual review.
                </span>
              </div>

              <div className="toggle-group">
                <div className="toggle-info">
                  <span className="toggle-title">Enable Auto-Drafting</span>
                  <span className="toggle-desc">
                    Automatically draft responses for high-confidence matches upon RFP import.
                  </span>
                </div>
                <input
                  type="checkbox"
                  className="toggle-switch"
                  checked={aiPreferences.autoDrafting}
                  onChange={(e) =>
                    setAiPreferences({
                      ...aiPreferences,
                      autoDrafting: e.target.checked,
                    })
                  }
                />
              </div>

              <div className="toggle-group">
                <div className="toggle-info">
                  <span className="toggle-title">Auto-Attach Compliance Audits</span>
                  <span className="toggle-desc">
                    Automatically attach relevant SOC2 or ISO certificates to questions mentioning audit evidence.
                  </span>
                </div>
                <input
                  type="checkbox"
                  className="toggle-switch"
                  checked={aiPreferences.autoAttachAuditReports}
                  onChange={(e) =>
                    setAiPreferences({
                      ...aiPreferences,
                      autoAttachAuditReports: e.target.checked,
                    })
                  }
                />
              </div>
            </div>
          )}

          {/* Notifications Settings */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h3 className="section-title">Notification Preferences</h3>
              <p className="section-desc">Manage how and when your team receives alerts.</p>

              <div className="toggle-group">
                <div className="toggle-info">
                  <span className="toggle-title">Pending Approval Emails</span>
                  <span className="toggle-desc">
                    Notify designated reviewers when a new clause requires manual sign-off.
                  </span>
                </div>
                <input
                  type="checkbox"
                  className="toggle-switch"
                  checked={notifications.emailApprovals}
                  onChange={(e) =>
                    setNotifications({
                      ...notifications,
                      emailApprovals: e.target.checked,
                    })
                  }
                />
              </div>

              <div className="toggle-group">
                <div className="toggle-info">
                  <span className="toggle-title">Slack / Teams Integration</span>
                  <span className="toggle-desc">
                    Post RFP progress updates and review alerts directly to Slack workspace channels.
                  </span>
                </div>
                <input
                  type="checkbox"
                  className="toggle-switch"
                  checked={notifications.slackAlerts}
                  onChange={(e) =>
                    setNotifications({
                      ...notifications,
                      slackAlerts: e.target.checked,
                    })
                  }
                />
              </div>

              <div className="toggle-group">
                <div className="toggle-info">
                  <span className="toggle-title">Weekly Digest Email</span>
                  <span className="toggle-desc">
                    Receive a weekly overview of time saved, knowledge vault indexing, and completed RFPs.
                  </span>
                </div>
                <input
                  type="checkbox"
                  className="toggle-switch"
                  checked={notifications.weeklyDigest}
                  onChange={(e) =>
                    setNotifications({
                      ...notifications,
                      weeklyDigest: e.target.checked,
                    })
                  }
                />
              </div>
            </div>
          )}

          {/* Security & API Keys Settings */}
          {activeTab === 'security' && (
            <div className="settings-section">
              <h3 className="section-title">API Keys & Authentication</h3>
              <p className="section-desc">
                Manage secret keys for workspace integrations and custom LLM connections.
              </p>

              <div className="api-key-box">
                <div className="key-info">
                  <span className="key-name">Production API Secret</span>
                  <span className="key-value">lx_live_8f3a921d7e2b...4a89</span>
                </div>
                <button className="btn-secondary">Revoke & Regenerate</button>
              </div>

              <div className="api-key-box">
                <div className="key-info">
                  <span className="key-name">Webhook Integration Endpoint</span>
                  <span className="key-value">https://api.lexvault.app/v1/webhooks/rfp-events</span>
                </div>
                <button className="btn-secondary">Copy Link</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}