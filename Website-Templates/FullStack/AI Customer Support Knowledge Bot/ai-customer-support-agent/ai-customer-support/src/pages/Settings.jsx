import React, { useState } from 'react'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [saveStatus, setSaveStatus] = useState('')

  // Form State
  const [profile, setProfile] = useState({
    fullName: 'Jane Doe',
    email: 'jane.doe@realtygroup.com',
    phone: '+1 (555) 234-5678',
    brokerage: 'Premier Realty Group',
    licenseNumber: 'RE-98765432',
  })

  const [aiPreferences, setAiPreferences] = useState({
    defaultTone: 'Luxury & Elegant',
    autoIncludeHashtags: true,
    autoIncludeEmoji: true,
    targetLanguage: 'English (US)',
  })

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    weeklyReport: true,
    creditWarnings: true,
  })

  const handleSave = (e) => {
    e.preventDefault()
    setSaveStatus('Settings saved successfully!')
    setTimeout(() => setSaveStatus(''), 3000)
  }

  return (
    <div className="settings-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings & Preferences</h1>
          <p className="page-subtitle">
            Manage your account details, AI generation defaults, and notification preferences.
          </p>
        </div>
        {saveStatus && <div className="save-toast">{saveStatus}</div>}
      </div>

      {/* Settings Navigation Tabs */}
      <div className="settings-tabs">
        {[
          { id: 'profile', label: 'Profile & Brokerage' },
          { id: 'ai', label: 'AI Brand & Tone Defaults' },
          { id: 'notifications', label: 'Notifications' },
          { id: 'api', label: 'API & Integrations' },
        ].map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="settings-content">
        {/* TAB 1: Profile & Brokerage */}
        {activeTab === 'profile' && (
          <div className="settings-section">
            <h3 className="section-title">Agent Profile Details</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Brokerage Name</label>
                <input
                  type="text"
                  value={profile.brokerage}
                  onChange={(e) => setProfile({ ...profile, brokerage: e.target.value })}
                />
              </div>

              <div className="form-group full-span">
                <label>Real Estate License Number</label>
                <input
                  type="text"
                  value={profile.licenseNumber}
                  onChange={(e) => setProfile({ ...profile, licenseNumber: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI Brand & Tone */}
        {activeTab === 'ai' && (
          <div className="settings-section">
            <h3 className="section-title">AI Content Preferences</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Default Writing Tone</label>
                <select
                  value={aiPreferences.defaultTone}
                  onChange={(e) => setAiPreferences({ ...aiPreferences, defaultTone: e.target.value })}
                  className="settings-select"
                >
                  <option>Luxury & Elegant</option>
                  <option>Energetic & Hype</option>
                  <option>Professional & Informative</option>
                  <option>Short & Casual</option>
                </select>
              </div>

              <div className="form-group">
                <label>Target Language</label>
                <select
                  value={aiPreferences.targetLanguage}
                  onChange={(e) => setAiPreferences({ ...aiPreferences, targetLanguage: e.target.value })}
                  className="settings-select"
                >
                  <option>English (US)</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>

              <div className="toggle-group full-span">
                <div className="toggle-info">
                  <strong>Auto-include Hashtags</strong>
                  <p>Automatically append relevant real estate hashtags to generated social posts.</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={aiPreferences.autoIncludeHashtags}
                    onChange={(e) => setAiPreferences({ ...aiPreferences, autoIncludeHashtags: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-group full-span">
                <div className="toggle-info">
                  <strong>Include Emojis</strong>
                  <p>Enhance captions and social copy with context-aware emojis.</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={aiPreferences.autoIncludeEmoji}
                    onChange={(e) => setAiPreferences({ ...aiPreferences, autoIncludeEmoji: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Notifications */}
        {activeTab === 'notifications' && (
          <div className="settings-section">
            <h3 className="section-title">Notification Alerts</h3>
            <div className="toggle-list">
              <div className="toggle-group">
                <div className="toggle-info">
                  <strong>Email Activity Alerts</strong>
                  <p>Receive email updates when AI listings or PDFs finish generating.</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifications.emailAlerts}
                    onChange={(e) => setNotifications({ ...notifications, emailAlerts: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-group">
                <div className="toggle-info">
                  <strong>Weekly Performance Summary</strong>
                  <p>Get a weekly digest of your top-performing listing views and social engagement.</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifications.weeklyReport}
                    onChange={(e) => setNotifications({ ...notifications, weeklyReport: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-group">
                <div className="toggle-info">
                  <strong>Low Credit Warnings</strong>
                  <p>Receive an alert when your monthly AI credit balance drops below 10%.</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifications.creditWarnings}
                    onChange={(e) => setNotifications({ ...notifications, creditWarnings: e.target.checked })}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: API & Keys */}
        {activeTab === 'api' && (
          <div className="settings-section">
            <h3 className="section-title">API Keys & MLS Integrations</h3>
            <div className="form-grid">
              <div className="form-group full-span">
                <label>MLS Direct Connect API Key</label>
                <div className="input-with-button">
                  <input type="password" value="" readOnly />
                  <button type="button" className="btn-secondary-sm">Copy</button>
                </div>
              </div>

              <div className="form-group full-span">
                <label>Connected Social Accounts</label>
                <div className="connected-accounts">
                  <div className="account-row">
                    <span>Instagram Business</span>
                    <span className="status-tag published">Connected</span>
                  </div>
                  <div className="account-row">
                    <span>Facebook Page</span>
                    <span className="status-tag published">Connected</span>
                  </div>
                  <div className="account-row">
                    <span>LinkedIn Profile</span>
                    <span className="status-tag draft">Disconnected</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Action Footer */}
        <div className="settings-footer">
          <button type="submit" className="btn-sparkle">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}