import React from 'react'
import PromptEditor from '../components/PromptEditor'
import EscalationRulesMatrix from '../components/EscalationRulesMatrix'
import TestBench from '../components/TestBench'

export default function Overview() {
  return (
    <div className="overview-studio">
      <div className="overview-grid">
        {/* Left Column: Header + Prompt Editor + Escalation Rules */}
        <div className="studio-main-column">
          {/* Studio Header Bar placed inside main column */}
         <div className="overview-header">
      <div className="agent-title-meta">
        <div className="title-row">
          <h1>HR Onboarding Assistant v1.4</h1>
          <div className="environment-pills">
            <button className="pill active">Staging</button>
            <button className="pill">Production</button>
          </div>
        </div>
        <div className="save-status">
          <span>Last saved 2m ago by Priya N.</span>
          <span className="dot">•</span>
          <span className="autosaved-tag">Autosaved</span>
        </div>
      </div>

      <div className="header-actions">
        <button className="btn-history">
          <svg className="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          History
        </button>
        <button className="btn-deploy">
          <svg className="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-3.05 11a22.35 22.35 0 0 1-3.95 2z" />
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
          </svg>
          Deploy Agent
        </button>
      </div>
    </div>

          <PromptEditor />
          <EscalationRulesMatrix />
        </div>

        {/* Right Column: TestBench Sandbox */}
        <div className="studio-side-column">
          <TestBench />
        </div>
      </div>
    </div>
  )
}