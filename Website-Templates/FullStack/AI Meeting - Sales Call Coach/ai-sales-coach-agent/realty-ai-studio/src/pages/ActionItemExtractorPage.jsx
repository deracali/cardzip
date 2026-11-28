import React, { useState } from 'react'
import {
  Sparkles,
  Zap,
  AlertTriangle,
  ChevronDown,
  Plus,
  Play,
  CornerDownLeft,
  Check,
  FileJson
} from 'lucide-react'


export default function ActionItemExtractorPage() {
  const [env, setEnv] = useState('Production')
  const [selectedModel, setSelectedModel] = useState('Claude 3.5 Sonnet')
  const [strictParsing, setStrictParsing] = useState(true)
  const [temperature, setTemperature] = useState(0.1)
  const [confidenceThreshold, setConfidenceThreshold] = useState(85)
  const [maxExtractedItems, setMaxExtractedItems] = useState(15)
  const [inputText, setInputText] = useState('')

  const [rules] = useState([
    {
      id: '1',
      category: 'Immediate Action',
      colorClass: 'color-red',
      triggers: 'ASAP, by EOD, urgent, block, fix',
      guidance: 'Assign high priority tag & enforce explicit owner.',
      payloadKey: 'high_priority_tasks'
    },
    {
      id: '2',
      category: 'Assignment',
      colorClass: 'color-orange',
      triggers: 'will handle, assigned to, taking point',
      guidance: 'Extract user mention and link to target task.',
      payloadKey: 'assignee_mapping'
    },
    {
      id: '3',
      category: 'Deadline & Date',
      colorClass: 'color-cyan',
      triggers: 'by [Date], next week, due, timeline',
      guidance: 'Parse relative dates into ISO-8601 timestamps.',
      payloadKey: 'due_date_iso'
    },
    {
      id: '4',
      category: 'Decision Item',
      colorClass: 'color-emerald',
      triggers: 'agreed, decided, approved, consensus',
      guidance: 'Log as non-actionable resolution metadata.',
      payloadKey: 'logged_decisions'
    }
  ])

  return (
    <div className="extractor-page">
      {/* Header Navigation Bar */}
      <header className="app-header">
        <div className="breadcrumb-wrapper">
          <span className="breadcrumb-path">Agents / </span>
          <span className="breadcrumb-current">action-item-extractor</span>
        </div>
        <div className="header-status-pill">
          <span className="status-dot-emerald" />
          <span className="status-text">System Operational</span>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <main className="dashboard-container">
        {/* Top Banner Card */}
        <section className="agent-header-card">
          <div className="agent-header-top">
            <div className="agent-title-section">
              <h1 className="agent-title">Action Item Extractor Agent</h1>
              <span className="status-badge">
                <span className="status-dot-emerald" />
                Active
              </span>
            </div>

            <div className="agent-actions">
              <button className="btn btn-outline">Export Schema</button>
              <button className="btn btn-warning-outline">Reset Config</button>
              <button className="btn btn-primary">Deploy Agent</button>
            </div>
          </div>

          <div className="agent-env-row">
            <div className="env-switcher">
              <span className="env-label">Environment</span>
              <div className="tab-group">
                <button
                  className={`tab-btn ${env === 'Production' ? 'active' : ''}`}
                  onClick={() => setEnv('Production')}
                >
                  Production
                </button>
                <button
                  className={`tab-btn ${env === 'Staging' ? 'active' : ''}`}
                  onClick={() => setEnv('Staging')}
                >
                  Staging
                </button>
                <button
                  className={`tab-btn ${env === 'Development' ? 'active' : ''}`}
                  onClick={() => setEnv('Development')}
                >
                  Development
                </button>
              </div>
            </div>
            <div className="build-info">Build #v2.4.12 • Updated 2m ago</div>
          </div>

          <div className="agent-metrics-grid">
            <div className="metric-box">
              <div className="metric-icon-box icon-emerald">
                <Sparkles size={16} />
              </div>
              <div>
                <div className="metric-value">98.4%</div>
                <div className="metric-subtext">Extraction Precision</div>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon-box icon-cyan">
                <Zap size={16} />
              </div>
              <div>
                <div className="metric-value">340 ms</div>
                <div className="metric-subtext">Avg Processing Time</div>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon-box icon-amber">
                <AlertTriangle size={16} />
              </div>
              <div>
                <div className="metric-value">12</div>
                <div className="metric-subtext">Requires Review Today</div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Split Grid */}
        <div className="content-grid">
          {/* Main Column */}
          <div className="main-column">
            {/* Model Settings Panel */}
            <section className="dashboard-card">
              <div className="settings-top-row">
                <div className="model-selector-group">
                  <span className="section-label">PRIMARY MODEL</span>
                  <button className="model-dropdown-btn">
                    <span>{selectedModel}</span>
                    <ChevronDown size={14} className="dropdown-arrow" />
                  </button>
                  <div className="model-fallback-tags">
                    <span>Fallback:</span>
                    <span className="tag-separator">GPT-4o</span>
                  </div>
                </div>

                <div className="toggle-group">
                  <span className="section-label">STRICT PARSING</span>
                  <button
                    type="button"
                    className={`toggle-switch ${strictParsing ? 'active' : ''}`}
                    onClick={() => setStrictParsing(!strictParsing)}
                  >
                    <span className="toggle-knob" />
                  </button>
                  <span className={`toggle-status ${strictParsing ? 'enabled' : 'disabled'}`}>
                    {strictParsing ? 'ENABLED' : 'DISABLED'}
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
                    step="0.05"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="custom-range range-cyan"
                  />
                  <span className="slider-subtext">Low temperature for factual extraction</span>
                </div>

                <div className="slider-control-box">
                  <div className="slider-header">
                    <span className="slider-label">Confidence Threshold</span>
                    <span className="slider-value value-rose">{confidenceThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    step="1"
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(parseInt(e.target.value, 10))}
                    className="custom-range range-rose"
                  />
                  <span className="slider-subtext">Flag extractions below score</span>
                </div>

                <div className="slider-control-box">
                  <div className="slider-header">
                    <span className="slider-label">Max Extracted Items</span>
                    <span className="slider-value value-amber">{maxExtractedItems}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    step="1"
                    value={maxExtractedItems}
                    onChange={(e) => setMaxExtractedItems(parseInt(e.target.value, 10))}
                    className="custom-range range-amber"
                  />
                  <span className="slider-subtext">Cap per input payload</span>
                </div>
              </div>
            </section>

            {/* Rules Table */}
            <section className="dashboard-card">
              <div className="rules-header">
                <div className="title-group">
                  <h2 className="card-title">Extraction Rules & Metadata Taxonomy</h2>
                  <span className="rules-count">{rules.length} Active Rules</span>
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
                      <th>CATEGORY</th>
                      <th>TRIGGER KEYWORDS</th>
                      <th>GUIDANCE</th>
                      <th>OUTPUT SCHEMA KEY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rules.map((rule) => (
                      <tr key={rule.id}>
                        <td>
                          <div className="category-cell">
                            <span className={`category-bullet ${rule.colorClass}`}>●</span>
                            <span className="category-name">{rule.category}</span>
                          </div>
                        </td>
                        <td>
                          <span className="triggers-text">{rule.triggers}</span>
                        </td>
                        <td>
                          <span className="guidance-text">{rule.guidance}</span>
                        </td>
                        <td>
                          <span className="payload-tag">{rule.payloadKey}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="sidebar-column">
            {/* Test Bench */}
            <section className="dashboard-card">
              <div className="card-header-row">
                <h2 className="card-title">Test Bench</h2>
                <span className="dry-run-tag">Dry Run Sandbox</span>
              </div>

              <div className="transcript-container">
                <span className="transcript-label">INPUT TRANSCRIPT / NOTE</span>
                <div className="transcript-body">
                  <p className="transcript-line">
                    <span className="speaker-role">Sarah: </span>
                    <span className="speaker-text">
                      "We need to fix the authentication bug{' '}
                      <span className="text-highlight-red">ASAP</span> before the demo tomorrow."
                    </span>
                  </p>
                  <p className="transcript-line">
                    <span className="speaker-role">Alex: </span>
                    <span className="speaker-text">
                      "Got it. I'll take point on the patch and push it by{' '}
                      <span className="text-highlight-red">5 PM</span>."
                    </span>
                  </p>
                </div>
              </div>

              <div className="transcript-input-wrapper">
                <input
                  type="text"
                  placeholder="Type or paste sample sentence..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="transcript-input"
                />
                <button className="input-submit-btn" aria-label="Submit">
                  <CornerDownLeft size={13} />
                </button>
              </div>

              <button className="run-simulation-btn">
                <Play size={14} className="fill-current" />
                <span>Run Extractor Simulation</span>
              </button>
            </section>

            {/* Execution Trace */}
            <section className="dashboard-card">
              <div className="card-header-row">
                <div className="title-group">
                  <h2 className="card-title">Execution Trace</h2>
                  <span className="live-badge">Live Feed</span>
                </div>
                <span className="run-number">Run #8492</span>
              </div>

              <div className="trace-steps-list">
                <div className="step-card step-success">
                  <div className="step-header">
                    <span className="step-title">1. Entity & Keyword Parsing</span>
                    <span className="icon-success flex-center">
                      <Check size={12} /> Passed
                    </span>
                  </div>
                  <span className="step-details">Identified 2 trigger matches ("ASAP", "by 5 PM")</span>
                </div>

                <div className="step-card step-danger">
                  <div className="step-header">
                    <span className="step-title">2. Assignee Resolution</span>
                    <span className="tag-danger">FLAGGED</span>
                  </div>
                  <span className="step-details">
                    <span className="bullet-danger">●</span> Ambiguous mention: "Alex" (2 users found)
                  </span>
                </div>

                <div className="step-card step-warning">
                  <div className="step-header">
                    <span className="step-title">3. Confidence Score</span>
                    <span className="value-amber font-bold">78%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill" style={{ width: '78%' }} />
                  </div>
                  <span className="step-details">Below safety threshold (85%)</span>
                </div>

                <div className="step-card step-cyan">
                  <div className="step-header">
                    <span className="step-title">4. Extracted Output Payload</span>
                    <span className="icon-cyan flex-center">
                      <FileJson size={12} /> JSON
                    </span>
                  </div>
                  <div className="quote-box">
                    &#123; "task": "Fix auth bug", "assignee": "Alex", "priority": "high", "due": "Today 17:00" &#125;
                  </div>
                </div>
              </div>

              <div className="override-card">
                <div className="override-left">
                  <span className="override-dot" />
                  <span className="override-text">Human-in-the-Loop Required</span>
                </div>
                <button className="review-btn">Review Item</button>
              </div>

              <div className="trace-footer-stats">
                <div className="stat-item">
                  <span className="stat-value text-white">128ms</span>
                  <span className="stat-label">Latency</span>
                </div>
                <div className="stat-item border-x">
                  <span className="stat-value text-cyan">412</span>
                  <span className="stat-label">Tokens</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value text-emerald">$0.0012</span>
                  <span className="stat-label">Cost</span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  )
}