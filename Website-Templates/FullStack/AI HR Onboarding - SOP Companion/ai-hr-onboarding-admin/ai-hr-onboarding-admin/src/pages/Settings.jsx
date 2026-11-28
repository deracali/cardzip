import React, { useState } from 'react'
import {
  Sliders,
  Shield,
  Key,
  Cpu,
  Bell,
  Check,
  Copy,
  Eye,
  EyeOff,
  RefreshCw,
  Save,
  Trash2,
  Lock,
  Globe,
  Sparkles,
  Zap,
} from 'lucide-react'


export default function Settings() {
  const [activeTab, setActiveTab] = useState('general')
  const [savedSuccess, setSavedSuccess] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)
  const [copied, setCopied] = useState(false)

  // Settings State
  const [workspaceName, setWorkspaceName] = useState('OnboardPulse AI')
  const [primaryModel, setPrimaryModel] = useState('gemini-1.5-pro')
  const [chunkSize, setChunkSize] = useState('512')
  const [similarityThreshold, setSimilarityThreshold] = useState('0.75')
  const [autoSyncInterval, setAutoSyncInterval] = useState('15')
  const [autoScimEnabled, setAutoScimEnabled] = useState(true)
  const [slackAlerts, setSlackAlerts] = useState(true)
  const [weeklyDigest, setWeeklyDigest] = useState(true)


  const handleSaveSettings = (e) => {
    e.preventDefault()
    setSavedSuccess(true)
    setTimeout(() => setSavedSuccess(false), 2500)
  }

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="settings-page">
      {/* Top Page Header */}
      <div className="settings-page-header">
        <div>
          <h1 className="settings-title">Platform Settings</h1>
          <p className="settings-subtitle">
            Configure global workspace preferences, AI model parameters, vector indexing thresholds, and API access controls.
          </p>
        </div>

        <button className="save-changes-btn" onClick={handleSaveSettings}>
          {savedSuccess ? (
            <>
              <Check size={16} />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Save size={16} />
              <span>Save Changes</span>
            </>
          )}
        </button>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="settings-tabs-bar">
        <button
          className={`settings-tab ${activeTab === 'general' ? 'active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          <Globe size={15} />
          <span>General</span>
        </button>

        <button
          className={`settings-tab ${activeTab === 'ai' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai')}
        >
          <Cpu size={15} />
          <span>AI & Vector Engine</span>
        </button>

        <button
          className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveTab('security')}
        >
          <Shield size={15} />
          <span>Roles & Security</span>
        </button>

        <button
          className={`settings-tab ${activeTab === 'api' ? 'active' : ''}`}
          onClick={() => setActiveTab('api')}
        >
          <Key size={15} />
          <span>API & Webhooks</span>
        </button>

        <button
          className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          <Bell size={15} />
          <span>Notifications</span>
        </button>
      </div>

      {/* Main Settings Form Container */}
      <div className="settings-content-card">
        {/* 1. GENERAL SETTINGS */}
        {activeTab === 'general' && (
          <div className="settings-section">
            <h2 className="section-title">Workspace General Configuration</h2>
            <p className="section-desc">Manage workspace branding, system environment identifiers, and default language.</p>

            <div className="setting-row">
              <div className="setting-info">
                <label>Workspace Name</label>
                <span>Displayed in AI chat header and automated email summaries.</span>
              </div>
              <div className="setting-input">
                <input
                  type="text"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="settings-text-input"
                />
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <label>System Environment ID</label>
                <span>Identifier for backend indexing pipelines and telemetry.</span>
              </div>
              <div className="setting-input">
                <input
                  type="text"
                  value="us-east-1 :: prod-k8s-cluster"
                  disabled
                  className="settings-text-input disabled"
                />
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <label>Default Knowledge Language</label>
                <span>Primary language used for semantic parsing and document chunking.</span>
              </div>
              <div className="setting-input">
                <select className="settings-select">
                  <option value="en">English (US)</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* 2. AI & VECTOR ENGINE */}
        {activeTab === 'ai' && (
          <div className="settings-section">
            <h2 className="section-title">AI & Vector Embeddings Engine</h2>
            <p className="section-desc">Fine-tune how documents are parsed into vector representations for retrieval.</p>

            <div className="setting-row">
              <div className="setting-info">
                <label>Primary LLM Engine</label>
                <span>Model used for generating answer syntheses and filling knowledge gaps.</span>
              </div>
              <div className="setting-input">
                <select
                  value={primaryModel}
                  onChange={(e) => setPrimaryModel(e.target.value)}
                  className="settings-select"
                >
                  <option value="gemini-1.5-pro">Google Gemini 1.5 Pro (Recommended)</option>
                  <option value="gpt-4o">OpenAI GPT-4o</option>
                  <option value="claude-3-5-sonnet">Anthropic Claude 3.5 Sonnet</option>
                </select>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <label>Vector Chunk Size (Tokens)</label>
                <span>Defines segment lengths when processing PDF, Notion, or Loom transcripts.</span>
              </div>
              <div className="setting-input">
                <select
                  value={chunkSize}
                  onChange={(e) => setChunkSize(e.target.value)}
                  className="settings-select"
                >
                  <option value="256">256 tokens (High Precision / Smaller context)</option>
                  <option value="512">512 tokens (Balanced — Default)</option>
                  <option value="1024">1024 tokens (Broader Context)</option>
                </select>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <label>Cosine Similarity Threshold ({similarityThreshold})</label>
                <span>Minimum relevance score required for a document chunk to be cited in responses.</span>
              </div>
              <div className="setting-input slider-wrapper">
                <input
                  type="range"
                  min="0.50"
                  max="0.95"
                  step="0.05"
                  value={similarityThreshold}
                  onChange={(e) => setSimilarityThreshold(e.target.value)}
                  className="settings-range-slider"
                />
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <label>Automatic Connector Sync Frequency</label>
                <span>How frequently background jobs pull updates from Google Drive, Loom & Notion.</span>
              </div>
              <div className="setting-input">
                <select
                  value={autoSyncInterval}
                  onChange={(e) => setAutoSyncInterval(e.target.value)}
                  className="settings-select"
                >
                  <option value="5">Every 5 minutes</option>
                  <option value="15">Every 15 minutes (Default)</option>
                  <option value="60">Every 1 hour</option>
                  <option value="manual">Manual trigger only</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* 3. ROLES & SECURITY */}
        {activeTab === 'security' && (
          <div className="settings-section">
            <h2 className="section-title">Security & Role Enforcements</h2>
            <p className="section-desc">Enforce single sign-on (SSO), automated role provisioning, and RBAC matrix rules.</p>

            <div className="setting-row">
              <div className="setting-info">
                <label>SSO & SCIM Role Synchronization</label>
                <span>Automatically sync employee department tags (Engineering, Sales, HR) from Okta / Google Workspace.</span>
              </div>
              <div className="setting-input">
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={autoScimEnabled}
                    onChange={(e) => setAutoScimEnabled(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <label>Strict Vector Access Filtering</label>
                <span>Prevent cross-department document retrieval if an employee lacks explicit permission.</span>
              </div>
              <div className="setting-input">
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <label>Audit Log Retention Period</label>
                <span>Duration to preserve user query history, vector hits, and admin policy updates.</span>
              </div>
              <div className="setting-input">
                <select className="settings-select">
                  <option value="30">30 days</option>
                  <option value="90">90 days (Recommended)</option>
                  <option value="365">1 Year</option>
                  <option value="forever">Indefinite (Enterprise)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* 4. API & WEBHOOKS */}
        {activeTab === 'api' && (
          <div className="settings-section">
            <h2 className="section-title">API Keys & Outbound Webhooks</h2>
            <p className="section-desc">Manage active access tokens and destination webhooks for knowledge gap alerts.</p>

            <div className="setting-row full-width">
              <div className="setting-info">
                <label>Primary Workspace API Key</label>
                <span>Used for embedding query calls and programmatic document ingestion.</span>
              </div>
              <div className="api-key-box">
                <input
                  type={showApiKey ? 'text' : 'password'}
                  value={apiKey}
                  readOnly
                  className="api-key-input"
                />
                <button
                  type="button"
                  className="api-action-btn"
                  onClick={() => setShowApiKey(!showApiKey)}
                >
                  {showApiKey ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button type="button" className="api-action-btn" onClick={handleCopyKey}>
                  {copied ? <Check size={14} className="success-icon" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <label>Knowledge Gap Webhook URL</label>
                <span>Trigger payload whenever an unanswered employee query reaches high priority status.</span>
              </div>
              <div className="setting-input">
                <input
                  type="text"
                  placeholder="https://your-domain.com/api/webhooks/gaps"
                  className="settings-text-input"
                />
              </div>
            </div>
          </div>
        )}

        {/* 5. NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <div className="settings-section">
            <h2 className="section-header">Notification & Digest Channels</h2>
            <p className="section-desc">Configure automated Slack and email alerts for admins and department managers.</p>

            <div className="setting-row">
              <div className="setting-info">
                <label>Slack Alert Bot Notifications</label>
                <span>Notify #knowledge-admin channel when a new high-priority knowledge gap is logged.</span>
              </div>
              <div className="setting-input">
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={slackAlerts}
                    onChange={(e) => setSlackAlerts(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>

            <div className="setting-row">
              <div className="setting-info">
                <label>Weekly Unanswered Queries Digest</label>
                <span>Email department leads a weekly breakdown of missing SOP documentation.</span>
              </div>
              <div className="setting-input">
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={weeklyDigest}
                    onChange={(e) => setWeeklyDigest(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}