import React, { useState } from 'react'

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedAgent, setSelectedAgent] = useState('Max — Instant Dispatch')
  const [autoApproveClips, setAutoApproveClips] = useState(true)
  const [humanInTheLoop, setHumanInTheLoop] = useState(true)
  const [maxTokens, setMaxTokens] = useState(8000)

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="mobile-header">
        <div className="brand">
          <div className="logo-badge">R</div>
          <div className="brand-info">
            <h2>RemixAI - Agent Ops</h2>
            <span className="sub-status">
              <span className="live-dot"></span> 3 agents live · us-east-1 · v2.4.1
            </span>
          </div>
        </div>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}

      {/* Main Sidebar Panel */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand Header */}
        <div className="brand">
          <div className="logo-badge">R</div>
          <div className="brand-info">
            <h2>RemixAI - Agent Ops</h2>
            <span className="sub-status">
              <span className="live-dot"></span> 3 agents live · us-east-1 · v2.4.1
            </span>
          </div>
        </div>

        {/* Scrollable Content Container */}
        <div className="sidebar-content">
          {/* Active Agent Section */}
          <section className="sidebar-section">
            <span className="section-title">ACTIVE AGENT</span>
            
            {/* Primary Selected Agent Selector */}
            <div className="agent-selector active">
              <div className="agent-icon-badge">
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <div className="agent-details">
                <span className="agent-name">Max — Instant Dispatch</span>
                <span className="agent-status">
                  <span className="live-dot"></span> Live - 14 sessions
                </span>
              </div>
              <svg className="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                <polyline points="7 10 12 15 17 10" />
                <polyline points="7 14 12 9 17 14" />
              </svg>
            </div>

            {/* Quick Agent Switcher Grid */}
            <div className="agent-quick-grid">
              <button className="agent-pill">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
                ClipFinder AI
              </button>
              <button className="agent-pill">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
                Copywriter AI
              </button>
            </div>
          </section>

          {/* System Prompt & Personality Section */}
          <section className="sidebar-section">
            <div className="section-header">
              <span className="section-title">SYSTEM PROMPT & PERSONALITY</span>
              <span className="version-tag">v18 - Saved</span>
            </div>

            {/* Code / Editor Window */}
            <div className="code-editor-box">
              <div className="editor-topbar">
                <div className="window-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="file-name">max-dispatch.system.md</span>
                <span className="branch-name">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="10" height="10">
                    <line x1="6" y1="3" x2="6" y2="15" />
                    <circle cx="18" cy="6" r="3" />
                    <circle cx="6" cy="18" r="3" />
                    <path d="M18 9a9 9 0 0 1-9 9" />
                  </svg>
                  main
                </span>
              </div>

              <div className="code-body">
                <div className="code-line">
                  <span className="keyword">&gt; role:</span> <span className="value">dispatch_orchestrator</span>
                </div>
                <div className="code-line">
                  <span className="keyword">&gt; tone:</span> <span className="value">concise, creator-first, no fluff</span>
                </div>
                <div className="code-line comment"># fallback rules</div>
                <div className="code-line">
                  if confidence &lt; 0.72 <span className="op">&rarr;</span> <span className="fn">escalate_to_human()</span>
                </div>
                <div className="code-line">
                  if tokens &gt; 8k <span className="op">&rarr;</span> <span className="fn">summarize_context()</span>
                </div>
                <div className="code-line highlighted-tag">
                  never auto-publish without approval
                </div>
                <div className="cursor"></div>
              </div>

              <div className="editor-actions">
                <button className="btn-editor-secondary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                    <path d="M12 8v4l3 3" />
                    <circle cx="12" cy="12" r="9" />
                  </svg>
                  History
                </button>
                <button className="btn-editor-primary">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  Test prompt
                </button>
              </div>
            </div>
          </section>

          {/* Guardrails & Safety Section */}
          <section className="sidebar-section">
            <div className="section-header">
              <span className="section-title">GUARDRAILS & SAFETY</span>
              <span className="status-badge secure">&bull; SECURE</span>
            </div>

            <div className="guardrails-list">
              <div className="toggle-row">
                <div className="toggle-info">
                  <span className="toggle-label">Auto-approve clips</span>
                  <span className="toggle-subtext">Only if viral score &ge; 85</span>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={autoApproveClips}
                    onChange={(e) => setAutoApproveClips(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-row">
                <div className="toggle-info">
                  <span className="toggle-label">Human-in-the-loop</span>
                  <span className="toggle-subtext">Threshold: confidence &lt; 72%</span>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={humanInTheLoop}
                    onChange={(e) => setHumanInTheLoop(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="range-control">
                <div className="range-header">
                  <span className="toggle-label">Max tokens / call</span>
                  <span className="range-value">{maxTokens.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="12000"
                  step="500"
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(Number(e.target.value))}
                  className="custom-range"
                />
                <div className="range-labels">
                  <span>1k</span>
                  <span>Rate: 60 req/min</span>
                  <span>12k</span>
                </div>
              </div>
            </div>
          </section>

          {/* Tools & Integrations Section */}
          <section className="sidebar-section">
            <span className="section-title">TOOLS & INTEGRATIONS</span>
            <div className="tools-grid">
              <div className="tool-card connected">
                <div className="tool-check">✓</div>
                <div className="tool-info">
                  <span className="tool-name">Whisper API</span>
                  <span className="tool-status">Connected</span>
                </div>
              </div>

              <div className="tool-card connected">
                <div className="tool-check">✓</div>
                <div className="tool-info">
                  <span className="tool-name">FFmpeg</span>
                  <span className="tool-status">GPU x2</span>
                </div>
              </div>

              <div className="tool-card disabled">
                <div className="tool-check"></div>
                <div className="tool-info">
                  <span className="tool-name">Buffer / Hootsuite</span>
                  <span className="tool-status">Webhook off</span>
                </div>
              </div>

              <div className="tool-card connected">
                <div className="tool-check">✓</div>
                <div className="tool-info">
                  <span className="tool-name">CRM Sync</span>
                  <span className="tool-status">HubSpot</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </aside>
    </>
  )
}