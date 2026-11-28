import React, { useState } from 'react'

const agentsData = [
  {
    id: 'Overview',
    name: 'HR Onboarding Assistant',
    status: 'ACTIVE',
    version: 'v1.4',
    toolsCount: 12,
    citedRate: '98.2% cited',
  },
  {
    id: 'BenefitsGuideStudio',
    name: 'Benefits Guide AI',
    status: 'Draft',
    version: 'v2.0',
  },
  {
    id: 'ComplianceAuditorStudio',
    name: 'Compliance Auditor',
    status: 'Paused',
    version: 'v0.9',
  },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false)

  // Inference Controls State
  const [confidenceCutoff, setConfidenceCutoff] = useState(90)
  const [temperature, setTemperature] = useState(0.1)
  const [maxTokenLimit, setMaxTokenLimit] = useState(1024)
  const [strictCitationMode, setStrictCitationMode] = useState(true)
  const [piiRedaction, setPiiRedaction] = useState(true)

  const handleSelectAgent = (agentId) => {
    setActiveTab(agentId)
    setIsOpen(false)
  }

  // Calculate percentage fills for WebKit slider track gradients
  const confidencePercent = confidenceCutoff
  const tempPercent = (temperature / 1) * 100
  const tokenPercent = ((maxTokenLimit - 128) / (4096 - 128)) * 100

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="mobile-header">
        <div className="brand">
          <h2>AGENTS</h2>
        </div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
          {isOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          )}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}

      {/* Main Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* AGENTS SECTION */}
        <div className="sidebar-section">
          <div className="section-header">
            <span className="section-title">AGENTS</span>
            <button 
              className="btn-new"
              onClick={() => handleSelectAgent('CreateAgentPage')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
              New
            </button>
          </div>

          <div className="agents-list">
            {agentsData.map((agent) => {
              const isActive = activeTab === agent.id || (activeTab === 'HR Onboarding Assistant' && agent.id === 'Overview')
              return (
                <div
                  key={agent.id}
                  className={`agent-card ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectAgent(agent.id)}
                >
                  <div className="agent-card-header">
                    <span className="agent-name">{agent.name}</span>
                    {agent.status === 'ACTIVE' && (
                      <span className="badge badge-active">{agent.status}</span>
                    )}
                  </div>

                  {isActive ? (
                    <div className="agent-meta">
                      <span>{agent.version}</span>
                      <span>•</span>
                      <span>{agent.toolsCount} tools</span>
                      <span>•</span>
                      <span className="cited-text">{agent.citedRate}</span>
                    </div>
                  ) : (
                    <div className="agent-subtext">
                      <span>
                        {agent.version} - {agent.status}
                      </span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chevron-right"><path d="m9 18 6-6-6-6"/></svg>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* INFERENCE CONTROLS SECTION */}
        <div className="sidebar-section">
          <div className="section-header">
            <span className="section-title">INFERENCE CONTROLS</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="control-icon"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
          </div>

          <div className="controls-group">
            {/* Confidence Cutoff Slider */}
            <div className="control-item">
              <div className="control-label-row">
                <label htmlFor="confidence-cutoff">Confidence Cutoff</label>
                <span className="value-badge">{confidenceCutoff}%</span>
              </div>
              <input
                id="confidence-cutoff"
                type="range"
                min="0"
                max="100"
                value={confidenceCutoff}
                onChange={(e) => setConfidenceCutoff(Number(e.target.value))}
                className="slider slider-purple"
                style={{
                  background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${confidencePercent}%, #1e243d ${confidencePercent}%, #1e243d 100%)`
                }}
              />
            </div>

            {/* Temperature Slider */}
            <div className="control-item">
              <div className="control-label-row">
                <label htmlFor="temperature">Temperature</label>
                <span className="value-badge">{temperature}</span>
              </div>
              <input
                id="temperature"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="slider slider-green"
                style={{
                  background: `linear-gradient(to right, #10b981 0%, #10b981 ${tempPercent}%, #1e243d ${tempPercent}%, #1e243d 100%)`
                }}
              />
            </div>

            {/* Max Token Limit Slider */}
            <div className="control-item">
              <div className="control-label-row">
                <label htmlFor="max-tokens">Max Token Limit</label>
                <span className="value-badge">{maxTokenLimit}</span>
              </div>
              <input
                id="max-tokens"
                type="range"
                min="128"
                max="4096"
                step="128"
                value={maxTokenLimit}
                onChange={(e) => setMaxTokenLimit(Number(e.target.value))}
                className="slider slider-orange"
                style={{
                  background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${tokenPercent}%, #1e243d ${tokenPercent}%, #1e243d 100%)`
                }}
              />
            </div>

            {/* Strict Citation Mode Toggle */}
            <div className="control-toggle-row">
              <label htmlFor="strict-citation">Strict citation mode</label>
              <input
                id="strict-citation"
                type="checkbox"
                checked={strictCitationMode}
                onChange={(e) => setStrictCitationMode(e.target.checked)}
                className="toggle-checkbox"
              />
            </div>

            {/* PII Redaction Toggle */}
            <div className="control-toggle-row">
              <label htmlFor="pii-redaction">PII redaction</label>
              <input
                id="pii-redaction"
                type="checkbox"
                checked={piiRedaction}
                onChange={(e) => setPiiRedaction(e.target.checked)}
                className="toggle-checkbox"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM GUARDRAILS CARD */}
        <div className="sidebar-bottom">
          <div className="guardrails-card">
            <div className="guardrails-header">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shield-icon"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
              <span className="guardrails-title">Guardrails passing</span>
            </div>
            <p className="guardrails-desc">
              14 / 14 checks green. No speculation leaks in last 2.4k runs.
            </p>
            <div className="guardrails-progress-bar">
              <div className="progress-green" style={{ width: '85%' }}></div>
              <div className="progress-orange" style={{ width: '10%' }}></div>
              <div className="progress-pink" style={{ width: '5%' }}></div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}