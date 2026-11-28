import React, { useState } from 'react'
import { Sparkles, Zap, Activity } from 'lucide-react'

export default function AgentHeaderBanner({
  title = "Objection Detector AI v2.4",
  status = "Deployed in Production",
  buildInfo = "build #4821 • sha: 9f7ac2",
  precision = "96.4%",
  precisionDelta = "+0.5 this week",
  latency = "1.2s",
  latencyP95 = "p95 1.8s",
  invocations = "12,450",
  onExport,
  onRevert,
  onDeploy
}) {
  const [env, setEnv] = useState('Production')

  return (
    <div className="agent-header-card">
      {/* Top Bar: Title & Primary Actions */}
      <div className="agent-header-top">
        <div className="agent-title-section">
          <h1 className="agent-title">{title}</h1>
          <span className="status-badge">
            <span className="status-dot"></span>
            {status}
          </span>
        </div>

        <div className="agent-actions">
          <button onClick={onExport} className="btn btn-outline">
            Export JSON
          </button>
          <button onClick={onRevert} className="btn btn-warning-outline">
            Revert
          </button>
          <button onClick={onDeploy} className="btn btn-primary">
            Deploy New Version
          </button>
        </div>
      </div>

      {/* Middle Bar: Environment Switcher & Build Info */}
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
        <div className="build-info">{buildInfo}</div>
      </div>

      {/* Bottom Bar: Key Metrics Cards */}
      <div className="agent-metrics-grid">
        {/* Metric 1: Precision */}
        <div className="metric-box">
          <div className="metric-icon-box icon-emerald">
            <Sparkles size={16} />
          </div>
          <div className="metric-content">
            <div className="metric-value">{precision}</div>
            <div className="metric-subtext">Precision • {precisionDelta}</div>
          </div>
        </div>

        {/* Metric 2: Avg Latency */}
        <div className="metric-box">
          <div className="metric-icon-box icon-cyan">
            <Zap size={16} />
          </div>
          <div className="metric-content">
            <div className="metric-value">{latency}</div>
            <div className="metric-subtext">Avg Latency • {latencyP95}</div>
          </div>
        </div>

        {/* Metric 3: Invocations */}
        <div className="metric-box">
          <div className="metric-icon-box icon-amber">
            <Activity size={16} />
          </div>
          <div className="metric-content">
            <div className="metric-value">{invocations}</div>
            <div className="metric-subtext">Invocations / day</div>
          </div>
        </div>
      </div>
    </div>
  )
}