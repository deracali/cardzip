import React, { useState } from 'react'
import {
  SlidersHorizontal,
  Volume2,
  Sparkles,
  Film,
  GitCommit,
  Lock
} from 'lucide-react'


export default function AIModelInfrastructure() {
  // Toggle states for interactive elements
  const [toggles, setToggles] = useState({
    whisperRoute: true,
    whisperFallback: true,
    claudeRoute: true,
    claudeFallback: false,
    renderRoute: true,
    renderSpot: true
  })

  const handleToggle = (key) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="ai-infra-container">
      {/* Header Section */}
      <div className="infra-header">
        <div className="infra-header-left">
          <h2 className="infra-title">AI Model Infrastructure</h2>
          <p className="infra-subtitle">
            Real-time latency, errors &amp; traffic routing
          </p>
        </div>

        <div className="infra-header-right">
          <div className="refresh-status">
            <span className="dot dot-green"></span> Refreshed 8s ago
          </div>
          <button className="routing-rules-btn">
            <SlidersHorizontal size={13} />
            <span>Routing Rules</span>
          </button>
        </div>
      </div>

      {/* Grid of Infrastructure Cards */}
      <div className="infra-grid">
        {/* Card 1: Whisper Large v3 */}
        <div className="infra-card">
          <div className="card-header-row">
            <div className="model-info">
              <div className="icon-box icon-box-orange">
                <Volume2 size={15} />
              </div>
              <div>
                <h4 className="model-title">Whisper Large v3</h4>
                <span className="model-subtitle">Transcription</span>
              </div>
            </div>
            <span className="status-badge badge-healthy">Healthy</span>
          </div>

          <div className="latency-row">
            <div className="latency-val-group">
              <div className="latency-number-group">
                <span className="latency-value">1.8s</span>
                <span className="latency-change change-green">-0.3s</span>
              </div>
              <span className="latency-label">p95 latency</span>
            </div>

            {/* Mini Bar Chart */}
            <div className="latency-mini-bar">
              <span className="bar dim" style={{ height: '30%' }}></span>
              <span className="bar dim" style={{ height: '40%' }}></span>
              <span className="bar dim" style={{ height: '35%' }}></span>
              <span className="bar dim" style={{ height: '50%' }}></span>
              <span className="bar dim" style={{ height: '45%' }}></span>
              <span className="bar dim" style={{ height: '60%' }}></span>
              <span className="bar dim" style={{ height: '55%' }}></span>
              <span className="bar active" style={{ height: '85%' }}></span>
            </div>
          </div>

          <div className="metrics-box-row">
            <div className="metric-box">
              <span className="metric-box-label">Error rate</span>
              <span className="metric-box-val">0.4%</span>
            </div>
            <div className="metric-box">
              <span className="metric-box-label">Uptime 30d</span>
              <span className="metric-box-val">99.98%</span>
            </div>
          </div>

          <div className="toggles-group">
            <div className="toggle-row">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={toggles.whisperRoute}
                  onChange={() => handleToggle('whisperRoute')}
                />
                <span className="slider"></span>
              </label>
              <span className="toggle-label">Route traffic</span>
            </div>

            <div className="toggle-row">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={toggles.whisperFallback}
                  onChange={() => handleToggle('whisperFallback')}
                />
                <span className="slider"></span>
              </label>
              <span className="toggle-label">Auto-fallback to v2</span>
            </div>
          </div>

          <div className="card-footer-info">
            <GitCommit size={12} className="git-icon" />
            <span>Primary · 32 workers</span>
          </div>
        </div>

        {/* Card 2: Claude 3.5 + GPT-4o */}
        <div className="infra-card">
          <div className="card-header-row">
            <div className="model-info">
              <div className="icon-box icon-box-orange">
                <Sparkles size={15} />
              </div>
              <div>
                <h4 className="model-title">Claude 3.5 + GPT-4o</h4>
                <span className="model-subtitle">Text Generation</span>
              </div>
            </div>
            <span className="status-badge badge-healthy">Healthy</span>
          </div>

          <div className="latency-row">
            <div className="latency-val-group">
              <div className="latency-number-group">
                <span className="latency-value">3.2s</span>
                <span className="latency-change change-red">+0.4s</span>
              </div>
              <span className="latency-label">p95 latency</span>
            </div>

            {/* Mini Bar Chart */}
            <div className="latency-mini-bar">
              <span className="bar dim" style={{ height: '40%' }}></span>
              <span className="bar dim" style={{ height: '45%' }}></span>
              <span className="bar dim" style={{ height: '50%' }}></span>
              <span className="bar dim" style={{ height: '55%' }}></span>
              <span className="bar dim" style={{ height: '60%' }}></span>
              <span className="bar dim" style={{ height: '50%' }}></span>
              <span className="bar dim" style={{ height: '70%' }}></span>
              <span className="bar active" style={{ height: '90%' }}></span>
            </div>
          </div>

          <div className="metrics-box-row">
            <div className="metric-box">
              <span className="metric-box-label">Error rate</span>
              <span className="metric-box-val">1.1%</span>
            </div>
            <div className="metric-box">
              <span className="metric-box-label">Uptime 30d</span>
              <span className="metric-box-val">99.91%</span>
            </div>
          </div>

          <div className="toggles-group">
            <div className="toggle-row">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={toggles.claudeRoute}
                  onChange={() => handleToggle('claudeRoute')}
                />
                <span className="slider"></span>
              </label>
              <span className="toggle-label">Route traffic</span>
            </div>

            <div className="toggle-row">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={toggles.claudeFallback}
                  onChange={() => handleToggle('claudeFallback')}
                />
                <span className="slider"></span>
              </label>
              <span className="toggle-label disabled">Fallback provider</span>
            </div>
          </div>

          <div className="card-footer-info">
            <GitCommit size={12} className="git-icon" />
            <span>Split 70/30 · fallback on</span>
          </div>
        </div>

        {/* Card 3: Render Nodes x32 */}
        <div className="infra-card">
          <div className="card-header-row">
            <div className="model-info">
              <div className="icon-box icon-box-orange">
                <Film size={15} />
              </div>
              <div>
                <h4 className="model-title">Render Nodes ×32</h4>
                <span className="model-subtitle">Video Stitching</span>
              </div>
            </div>
            <span className="status-badge badge-healthy">Healthy</span>
          </div>

          <div className="latency-row">
            <div className="latency-val-group">
              <div className="latency-number-group">
                <span className="latency-value">28s</span>
                <span className="latency-change change-green">-4s</span>
              </div>
              <span className="latency-label">p95 latency</span>
            </div>

            {/* Mini Bar Chart */}
            <div className="latency-mini-bar">
              <span className="bar dim" style={{ height: '50%' }}></span>
              <span className="bar dim" style={{ height: '60%' }}></span>
              <span className="bar dim" style={{ height: '55%' }}></span>
              <span className="bar dim" style={{ height: '65%' }}></span>
              <span className="bar dim" style={{ height: '55%' }}></span>
              <span className="bar dim" style={{ height: '70%' }}></span>
              <span className="bar dim" style={{ height: '60%' }}></span>
              <span className="bar active" style={{ height: '95%' }}></span>
            </div>
          </div>

          <div className="metrics-box-row">
            <div className="metric-box">
              <span className="metric-box-label">Error rate</span>
              <span className="metric-box-val">0.9%</span>
            </div>
            <div className="metric-box">
              <span className="metric-box-label">Uptime 30d</span>
              <span className="metric-box-val">99.95%</span>
            </div>
          </div>

          <div className="toggles-group">
            <div className="toggle-row">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={toggles.renderRoute}
                  onChange={() => handleToggle('renderRoute')}
                />
                <span className="slider"></span>
              </label>
              <span className="toggle-label">Route traffic</span>
            </div>

            <div className="toggle-row">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={toggles.renderSpot}
                  onChange={() => handleToggle('renderSpot')}
                />
                <span className="slider"></span>
              </label>
              <span className="toggle-label">Spot overflow</span>
            </div>
          </div>

          <div className="card-footer-info">
            <GitCommit size={12} className="git-icon" />
            <span>Farm B · 82% CPU load</span>
          </div>
        </div>
      </div>

      {/* System Footer Strip */}
      <div className="infra-bottom-bar">
        <span>RemixAI Control Plane v4.2 · SOC2 Type II · All telemetry retained 90 days</span>
        <div className="audit-tag">
          <Lock size={12} />
          <span>Admin session audited</span>
        </div>
      </div>
    </div>
  )
}