import React, { useState } from 'react'
import TestBench from '../components/TestBench'


export default function ComplianceAuditorStudio() {
  const [systemPrompt, setSystemPrompt] = useState(
    'You are the Compliance & Regulatory Audit Assistant. Analyze internal policies, cross-reference regional labor laws, ISO certification standards, and data privacy regulations (GDPR/NDPR). Flag high-risk operational discrepancies and cite official section numbers for all compliance rulings.'
  )

  const [strictAuditMode, setStrictAuditMode] = useState(true)
  const [autoFlagViolations, setAutoFlagViolations] = useState(true)
  const [requireLegalCitations, setRequireLegalCitations] = useState(true)

  return (
    <div className="compliance-auditor-page">
      {/* Studio Top Header */}
      <div className="studio-header">
        <div>
          <div className="agent-badge">
            <span className="badge-icon">🛡️</span> Compliance Auditor AI
          </div>
          <h1 className="studio-title">Regulatory Compliance & Audit Studio</h1>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">Save Audit Draft</button>
          <button className="btn-primary">Deploy Auditor Agent</button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="workspace-grid">
        {/* Main Configuration Column */}
        <div className="primary-column">
          {/* Active Knowledge Source */}
          <div className="card-box">
            <div className="card-header">
              <h3>Active Regulatory Frameworks</h3>
              <span className="source-status">
                <span className="dot green"></span> Synced & Indexed
              </span>
            </div>
            <div className="file-info-row">
              <div className="file-meta">
                <span className="file-icon">📜</span>
                <div>
                  <div className="file-name">Compliance_Policy_2026.pdf</div>
                  <div className="file-subtext">210 indexed chunks · Updated 1 day ago</div>
                </div>
              </div>
              <button className="btn-tertiary">Manage Knowledge</button>
            </div>
          </div>

          {/* System Instruction / Prompt Editor */}
          <div className="card-box">
            <div className="card-header">
              <h3>Audit Persona & Mandate</h3>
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
                  checked={strictAuditMode}
                  onChange={(e) => setStrictAuditMode(e.target.checked)}
                />
                <span>Zero-tolerance audit mode</span>
              </label>
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={autoFlagViolations}
                  onChange={(e) => setAutoFlagViolations(e.target.checked)}
                />
                <span>Auto-flag critical discrepancies</span>
              </label>
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={requireLegalCitations}
                  onChange={(e) => setRequireLegalCitations(e.target.checked)}
                />
                <span>Require exact clause citations</span>
              </label>
            </div>
          </div>

          {/* Audit & Escalation Rules Table */}
          <div className="card-box">
            <div className="card-header">
              <h3>Risk Escalation & Routing Protocols</h3>
              <button className="btn-tertiary">+ Add Protocol</button>
            </div>
            <table className="escalation-table">
              <thead>
                <tr>
                  <th>Compliance Area</th>
                  <th>Severity Level</th>
                  <th>Automated Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Data Privacy (GDPR / NDPR)</td>
                  <td><span className="tag red">Critical Risk</span></td>
                  <td>Escalate immediately to Chief Legal Officer</td>
                </tr>
                <tr>
                  <td>Financial Reporting & Sox</td>
                  <td><span className="tag orange">High Risk</span></td>
                  <td>Notify Internal Audit Lead & freeze draft</td>
                </tr>
                <tr>
                  <td>Labor & HR Policy Drift</td>
                  <td><span className="tag yellow">Medium Risk</span></td>
                  <td>Generate discrepancy report for HR Ops</td>
                </tr>
                <tr>
                  <td>Standard Vendor Agreements</td>
                  <td><span className="tag green">Low Risk</span></td>
                  <td>Auto-verify against standard clause library</td>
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