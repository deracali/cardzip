import React, { useState } from 'react'


export default function TestBench() {
  const [promptText, setPromptText] = useState(
    'When does my parental leave start if my baby is due in March?'
  )
  const [humanEscalation, setHumanEscalation] = useState(true)

  return (
    <div className="test-bench-container">
      {/* Header */}
      <div className="test-bench-header">
        <span className="title">TEST BENCH</span>
        <span className="status-live">
          <span className="dot green"></span> Sandbox live
        </span>
      </div>

      {/* Input Box */}
      <div className="prompt-card">
        <textarea
          className="prompt-textarea"
          value={promptText}
          onChange={(e) => setPromptText(e.target.value)}
          rows={2}
        />
        <div className="prompt-footer">
          <div className="persona-tag">
            <span className="user-icon">👤</span>
            <span>Test persona: New hire</span>
          </div>
          <button className="reset-btn" title="Reset persona">
            ↻
          </button>
        </div>
      </div>

      {/* Action Button */}
      <button className="btn-simulate">
        <span className="play-icon">▷</span> Simulate Response
      </button>

      {/* Execution Trace Section */}
      <div className="trace-section">
        <div className="trace-header">
          <span className="trace-title">EXECUTION TRACE</span>
          <span className="trace-meta">1.2x · 3 steps</span>
        </div>

        <div className="trace-steps">
          {/* Step 1 */}
          <div className="trace-step-card step-purple">
            <div className="step-title">
              <span className="step-icon">📦</span>
              <span>Step 1: Document Retrieval</span>
            </div>
            <p className="step-subtext">Vector match:</p>
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: '98%' }}></div>
            </div>
            <div className="step-match-footer">
              <span>Enterprise_Handbook chunks</span>
              <span className="percentage">98%</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="trace-step-card step-green">
            <div className="step-title green-text">
              <span className="step-icon">🔒</span>
              <span>Step 2: Source Verification</span>
            </div>
            <p className="step-link">Enterprise_Handbook_2026.pdf (Page 12)</p>
            <p className="step-subtext">hash verified · §4.2 Parental Leave</p>
          </div>

          {/* Step 3 */}
          <div className="trace-step-card step-orange">
            <div className="step-title orange-text">
              <span className="step-icon">⚡</span>
              <span>Step 3: Response + Citations</span>
            </div>
            <p className="response-quote">
              "Leave starts on birth date, 12 weeks paid"
            </p>
            <div className="badge-row">
              <span className="badge badge-purple">[Doc p.12]</span>
              <span className="badge badge-green">cited ✓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Human Escalation Toggle */}
      <div className="escalation-card">
        <div className="escalation-info">
          <span className="escalation-icon">⚙️</span>
          <div>
            <div className="escalation-title">Human escalation</div>
            <div className="escalation-subtext">Route to on-call HR</div>
          </div>
        </div>
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={humanEscalation}
            onChange={(e) => setHumanEscalation(e.target.checked)}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      {/* Log Preview */}
      <div className="log-preview-section">
        <div className="log-header">
          <span>LOG PREVIEW</span>
          <button className="view-all-btn">View all</button>
        </div>

        <div className="log-list">
          <div className="log-item">
            <span className="log-text">14:02:11 · cited response</span>
            <span className="log-status pass">PASS</span>
          </div>
          <div className="log-item">
            <span className="log-text">13:58:44 · low confidence</span>
            <span className="log-status escalated">ESCALATED</span>
          </div>
          <div className="log-item">
            <span className="log-text">13:51:02 · speculation blocked</span>
            <span className="log-status blocked">BLOCKED</span>
          </div>
        </div>
      </div>
    </div>
  )
}