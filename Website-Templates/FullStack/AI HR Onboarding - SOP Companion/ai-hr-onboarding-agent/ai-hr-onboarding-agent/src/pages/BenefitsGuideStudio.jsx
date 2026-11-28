import React, { useState } from 'react'
import TestBench from '../components/TestBench'


export default function BenefitsGuideStudio() {
  const [systemPrompt, setSystemPrompt] = useState(
    'You are the Benefits Guide AI assistant. Your role is to help employees navigate health insurance options, 401(k) matching, dental/vision plans, and parental leave policies using only verified HR benefit documents.'
  )

  const [strictPolicy, setStrictPolicy] = useState(true)
  const [requireCitations, setRequireCitations] = useState(true)

  return (
    <div className="benefits-guide-page">
      {/* Studio Top Header */}
      <div className="studio-header">
        <div>
          <div className="agent-badge">
            <span className="badge-icon">🏥</span> Benefits Guide AI
          </div>
          <h1 className="studio-title">Benefits & Open Enrollment Studio</h1>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">Save Draft</button>
          <button className="btn-primary">Publish Agent</button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="workspace-grid">
        {/* Main Configuration Column */}
        <div className="primary-column">
          {/* Active Knowledge Source */}
          <div className="card-box">
            <div className="card-header">
              <h3>Active Knowledge Base</h3>
              <span className="source-status">
                <span className="dot green"></span> Live
              </span>
            </div>
            <div className="file-info-row">
              <div className="file-meta">
                <span className="file-icon">📄</span>
                <div>
                  <div className="file-name">Benefits_Guide_v2.pdf</div>
                  <div className="file-subtext">86 indexed chunks · Updated 2 days ago</div>
                </div>
              </div>
              <button className="btn-tertiary">Replace PDF</button>
            </div>
          </div>

          {/* System Instruction / Prompt Editor */}
          <div className="card-box">
            <div className="card-header">
              <h3>System Persona & Boundaries</h3>
            </div>
            <textarea
              className="prompt-textarea"
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              rows={5}
            />
            <div className="toggle-group">
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={strictPolicy}
                  onChange={(e) => setStrictPolicy(e.target.checked)}
                />
                <span>Strictly block off-policy health advice</span>
              </label>
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={requireCitations}
                  onChange={(e) => setRequireCitations(e.target.checked)}
                />
                <span>Require explicit page citations</span>
              </label>
            </div>
          </div>

          {/* Escalation Rules Table */}
          <div className="card-box">
            <div className="card-header">
              <h3>Benefits Escalation Rules</h3>
              <button className="btn-tertiary">+ Add Rule</button>
            </div>
            <table className="escalation-table">
              <thead>
                <tr>
                  <th>Topic / Category</th>
                  <th>Condition</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Medical Claim Disputes</td>
                  <td>Confidence &lt; 85%</td>
                  <td><span className="tag orange">Escalate to HR Benefits</span></td>
                </tr>
                <tr>
                  <td>COBRA / Offboarding</td>
                  <td>Always</td>
                  <td><span className="tag blue">Route to Benefits Lead</span></td>
                </tr>
                <tr>
                  <td>401(k) Contribution Changes</td>
                  <td>Standard Query</td>
                  <td><span className="tag green">Auto-reply with portal link</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Real-time Testing Bench Column */}
        <div className="secondary-column">
          <TestBench />
        </div>
      </div>
    </div>
  )
}