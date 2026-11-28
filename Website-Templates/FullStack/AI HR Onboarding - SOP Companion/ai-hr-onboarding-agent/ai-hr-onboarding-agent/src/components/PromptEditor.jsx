import React from 'react'

export default function PromptEditor() {
  const variables = ['employee_role', 'department', 'policy_document']

  return (
    <div className="prompt-editor-card">
      {/* Header */}
      <div className="editor-header">
        <div className="header-title">
          <span className="file-icon">📄</span>
          <h3 className="file-name">system_prompt.md</h3>
          <span className="badge-variables">3 variables</span>
        </div>
        <div className="header-status">
          <span className="status-item valid">
            <span className="dot green"></span> Syntax valid
          </span>
          <span className="status-item saved">✓ Saved</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="editor-body">
        {/* Left Code/Prompt Editor */}
        <div className="editor-code-container">
          <div className="line-numbers">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
            <span>6</span>
            <span>7</span>
          </div>
          <div className="code-content">
            <p>
              You are <span className="highlight-purple">OnboardPulse</span>, the HR onboarding copilot.
            </p>
            <p className="text-muted">
              Tone: warm, precise, inclusive. Reading level: grade 8.
            </p>
            <p>
              Context → role= <span className="var-chip">{"{{employee_role}}"}</span> dept= <span className="var-chip">{"{{department}}"}</span>
            </p>
            <p>
              Ground every answer in <span className="var-chip red">{"{{policy_document}}"}</span> only.
            </p>
            <p className="highlight-green">
              RULE citation_required: inline [Doc p.X] after each claim.
            </p>
            <p className="highlight-red">
              RULE no_speculation: If confidence &lt; 0.90 → escalate.
            </p>
            <p className="highlight-bold">
              NEVER invent dates, amounts, or legal outcomes.
            </p>
            <span className="cursor"></span>
          </div>
        </div>

        {/* Right Sidebar Panel */}
        <div className="editor-sidebar">
          <div className="sidebar-section">
            <span className="sidebar-title">PARAMETERS</span>
            <div className="parameters-list">
              {variables.map((v) => (
                <div key={v} className="parameter-chip">
                  {`{{${v}}}`}
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <span className="sidebar-title">BOUNDARIES</span>
            <p className="boundaries-text">
              No speculation · Cite all · Escalate &lt; 90%
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}