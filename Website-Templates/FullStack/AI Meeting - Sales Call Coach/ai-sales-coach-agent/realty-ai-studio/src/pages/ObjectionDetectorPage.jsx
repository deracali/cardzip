import React, { useState } from 'react'
import {
  Sparkles,
  Zap,
  Activity,
  ChevronDown,
  Plus,
  Play,
  CornerDownLeft,
  Check
} from 'lucide-react'


export default function ObjectionDetectorPage() {
  // Page State
  const [env, setEnv] = useState('Production')
  const [selectedModel, setSelectedModel] = useState('GPT-4o')
  const [autoPush, setAutoPush] = useState(true)
  const [temperature, setTemperature] = useState(0.2)
  const [confidenceThreshold, setConfidenceThreshold] = useState(85)
  const [maxTokens, setMaxTokens] = useState(1024)
  const [inputText, setInputText] = useState('')

  // Rules State
  const [rules, setRules] = useState([
    {
      id: '1',
      category: 'Pricing / ROI',
      colorClass: 'color-red',
      triggers: '"too expensive", "budget freeze"',
      guidance: 'Compare TCO vs legacy setup',
      payload: 'Attach PDF',
      enabled: true
    },
    {
      id: '2',
      category: 'Timing',
      colorClass: 'color-orange',
      triggers: '"next quarter", "not now"',
      guidance: 'Offer pilot + Q-start onboarding',
      payload: 'Suggest Script',
      enabled: true
    },
    {
      id: '3',
      category: 'Authority',
      colorClass: 'color-cyan',
      triggers: '"need CFO sign-off"',
      guidance: 'Ask for multi-thread intro',
      payload: 'CRM Task',
      enabled: true
    },
    {
      id: '4',
      category: 'Competition',
      colorClass: 'color-emerald',
      triggers: '"evaluating Acme"',
      guidance: 'Trigger battlecard v3',
      payload: 'Inject Card',
      enabled: false
    }
  ])

  const toggleRule = (id) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    )
  }

  return (
    <div className="page-wrapper">
      {/* 1. Header Navigation Bar */}
      <header className="app-header">
        <div className="breadcrumb-wrapper">
          <span className="breadcrumb-path">studio / agents / </span>
          <span className="breadcrumb-current">objection-detector-v2.4</span>
        </div>
        <div className="header-status-pill">
          <span className="status-dot-emerald" />
          <span className="status-text">All systems operational</span>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <main className="dashboard-container">
        {/* 2. Top Banner Card */}
        <section className="agent-header-card">
          <div className="agent-header-top">
            <div className="agent-title-section">
              <h1 className="agent-title">Objection Detector AI v2.4</h1>
              <span className="status-badge">
                <span className="status-dot-emerald" />
                Deployed in Production
              </span>
            </div>

            <div className="agent-actions">
              <button className="btn btn-outline">Export JSON</button>
              <button className="btn btn-warning-outline">Revert</button>
              <button className="btn btn-primary">Deploy New Version</button>
            </div>
          </div>

          <div className="agent-env-row">
            <div className="env-switcher">
              <span className="env-label">Environment</span>
              <div className="tab-group">
                <button
                  className={`tab-btn ${env === 'Staging' ? 'active' : ''}`}
                  onClick={() => setEnv('Staging')}
                >
                  Staging
                </button>
                <button
                  className={`tab-btn ${env === 'Production' ? 'active' : ''}`}
                  onClick={() => setEnv('Production')}
                >
                  Production
                </button>
              </div>
            </div>
            <div className="build-info">build #4821 • sha: 9f7ac2</div>
          </div>

          <div className="agent-metrics-grid">
            <div className="metric-box">
              <div className="metric-icon-box icon-emerald">
                <Sparkles size={16} />
              </div>
              <div>
                <div className="metric-value">96.4%</div>
                <div className="metric-subtext">Precision • +0.5 this week</div>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon-box icon-cyan">
                <Zap size={16} />
              </div>
              <div>
                <div className="metric-value">1.2s</div>
                <div className="metric-subtext">Avg Latency • p95 1.8s</div>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon-box icon-amber">
                <Activity size={16} />
              </div>
              <div>
                <div className="metric-value">12,450</div>
                <div className="metric-subtext">Invocations / day</div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Main Content Split Grid */}
        <div className="content-grid">
          {/* Left Main Column: Settings & Rules */}
          <div className="main-column">
            {/* Model Settings Panel */}
            <section className="dashboard-card">
              <div className="settings-top-row">
                <div className="model-selector-group">
                  <span className="section-label">MODEL SETTINGS</span>
                  <button className="model-dropdown-btn">
                    <span className="status-dot-emerald" />
                    <span>{selectedModel}</span>
                    <ChevronDown size={14} className="dropdown-arrow" />
                  </button>
                  <div className="model-fallback-tags">
                    <span>Claude 3.5 Sonnet</span>
                    <span className="tag-separator">•</span>
                    <span>Gemini Pro</span>
                  </div>
                </div>

                <div className="toggle-group">
                  <span className="toggle-label">Auto-push to CRM</span>
                  <button
                    type="button"
                    className={`toggle-switch ${autoPush ? 'active' : ''}`}
                    onClick={() => setAutoPush(!autoPush)}
                  >
                    <span className="toggle-knob" />
                  </button>
                  <span className={`toggle-status ${autoPush ? 'enabled' : 'disabled'}`}>
                    {autoPush ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>

              <div className="settings-sliders-grid">
                <div className="slider-control-box">
                  <div className="slider-header">
                    <span className="slider-label">Temperature</span>
                    <span className="slider-value value-cyan">{temperature.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="custom-range range-cyan"
                  />
                  <span className="slider-subtext">Deterministic extraction</span>
                </div>

                <div className="slider-control-box">
                  <div className="slider-header">
                    <span className="slider-label">Confidence threshold</span>
                    <span className="slider-value value-rose">{confidenceThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(parseInt(e.target.value, 10))}
                    className="custom-range range-rose"
                  />
                  <span className="slider-subtext">Below → human review</span>
                </div>

                <div className="slider-control-box">
                  <div className="slider-header">
                    <span className="slider-label">Max tokens / call</span>
                    <span className="slider-value value-amber">{maxTokens.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="256"
                    max="4096"
                    step="128"
                    value={maxTokens}
                    onChange={(e) => setMaxTokens(parseInt(e.target.value, 10))}
                    className="custom-range range-amber"
                  />
                  <span className="slider-subtext">342 avg used</span>
                </div>
              </div>
            </section>

            {/* Trigger & Counter-Pitch Rules */}
            <section className="dashboard-card">
              <div className="rules-header">
                <div className="title-group">
                  <h3 className="card-title">Trigger & Counter-Pitch Rules</h3>
                  <span className="rules-count">{rules.length} rules</span>
                </div>
                <button className="add-rule-btn">
                  <Plus size={14} />
                  <span>Add Rule</span>
                </button>
              </div>

              <div className="table-responsive">
                <table className="rules-table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Keyword Triggers</th>
                      <th>Rep Guidance</th>
                      <th>Payload</th>
                      <th className="text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rules.map((rule) => (
                      <tr key={rule.id}>
                        <td>
                          <div className="category-cell">
                            <span className={`category-bullet ${rule.colorClass}`}>■</span>
                            <span className={`category-name ${rule.colorClass}`}>
                              {rule.category}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className="triggers-text">{rule.triggers}</span>
                        </td>
                        <td>
                          <span className="guidance-text">{rule.guidance}</span>
                        </td>
                        <td>
                          <span className="payload-tag">{rule.payload}</span>
                        </td>
                        <td className="text-right">
                          <button
                            type="button"
                            className={`toggle-switch ${rule.enabled ? 'active' : ''}`}
                            onClick={() => toggleRule(rule.id)}
                          >
                            <span className="toggle-knob" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Sidebar: Test Bench & Trace Log */}
          <aside className="sidebar-column">
            {/* Real-Time Test Bench */}
            <section className="dashboard-card">
              <div className="card-header-row">
                <div className="title-group">
                  <span className="status-dot-emerald" />
                  <h3 className="card-title">Real-Time Test Bench</h3>
                </div>
                <span className="dry-run-tag">dry-run</span>
              </div>

              <div className="transcript-container">
                <span className="transcript-label">SAMPLE TRANSCRIPT</span>
                <div className="transcript-body">
                  <p className="transcript-line">
                    <span className="speaker-role">Rep: </span>
                    <span className="speaker-text">"Our platform cuts ramp time 40%..."</span>
                  </p>
                  <p className="transcript-line">
                    <span className="speaker-role">Prospect: </span>
                    <span className="text-highlight-red">
                      "Sounds good, but pricing feels steep vs our legacy setup. Need CFO sign-off anyway."
                    </span>
                  </p>
                  <p className="transcript-line">
                    <span className="speaker-role">Rep: </span>
                    <span className="speaker-text">"Totally get it — can I walk you through TCO?"</span>
                  </p>
                </div>
              </div>

              <button className="run-simulation-btn">
                <Play size={14} className="fill-current" />
                <span>Run Agent Simulation</span>
              </button>

              <div className="transcript-input-wrapper">
                <input
                  type="text"
                  placeholder="Paste transcript..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="transcript-input"
                />
                <button className="input-submit-btn" aria-label="Submit">
                  <CornerDownLeft size={13} />
                </button>
              </div>
            </section>

            {/* Live Execution Trace */}
            <section className="dashboard-card">
              <div className="card-header-row">
                <div className="title-group">
                  <h3 className="card-title">Live Execution Trace</h3>
                  <span className="live-badge">
                    <span className="status-dot-emerald" />
                    live
                  </span>
                </div>
                <span className="run-number">run #8,412</span>
              </div>

              <div className="trace-steps-list">
                <div className="step-card step-success">
                  <div className="step-header">
                    <div className="step-title-group">
                      <Check size={13} className="icon-success" />
                      <span className="step-title">
                        STEP 1 • <strong>Audio Chunking Complete</strong>
                      </span>
                    </div>
                    <span className="step-duration">12ms</span>
                  </div>
                </div>

                <div className="step-card step-danger">
                  <div className="step-header">
                    <div className="step-title-group">
                      <span className="bullet-danger">■</span>
                      <span className="step-title">
                        STEP 2 • <strong>Objection Identified</strong> →
                      </span>
                      <span className="tag-danger">Pricing / ROI</span>
                    </div>
                  </div>
                  <p className="step-details">
                    trigger: "pricing feels steep" + "CFO sign-off"
                  </p>
                </div>

                <div className="step-card step-warning">
                  <div className="step-header">
                    <div className="step-title-group">
                      <span className="bullet-warning">■</span>
                      <span className="step-title">
                        STEP 3 • <strong>Confidence Score: 94.2%</strong>
                      </span>
                    </div>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill" style={{ width: '94.2%' }} />
                  </div>
                  <p className="step-details">threshold 85% → auto-pitch approved</p>
                </div>

                <div className="step-card step-cyan">
                  <div className="step-header">
                    <div className="step-title-group">
                      <Sparkles size={13} className="icon-cyan" />
                      <span className="step-title">
                        STEP 4 • <strong>Counter-Pitch Injected</strong>
                      </span>
                    </div>
                  </div>
                  <div className="quote-box">
                    "Compare TCO against legacy setup — 3.2x ROI in 6 mo. PDF attached."
                  </div>
                </div>

                <div className="override-card">
                  <div className="override-left">
                    <span className="override-dot" />
                    <span className="override-text">Human-in-the-loop override available</span>
                  </div>
                  <button className="review-btn">Review</button>
                </div>
              </div>

              <div className="trace-footer-stats">
                <div className="stat-item">
                  <span className="stat-value text-white">342</span>
                  <span className="stat-label">Tokens</span>
                </div>
                <div className="stat-item border-x">
                  <span className="stat-value text-cyan">580ms</span>
                  <span className="stat-label">Latency</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value text-emerald">$0.0012</span>
                  <span className="stat-label">/ call</span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  )
}