import React, { useState } from 'react'


export default function CreateAgentPage() {
  const [formData, setFormData] = useState({
    agentName: '',
    roleDescription: '',
    knowledgeBase: 'Enterprise_Handbook_2026.pdf',
    confidenceThreshold: 0.9,
    strictCitations: true,
    autoEscalation: true,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle agent creation logic
    console.log('Creating new agent:', formData)
  }

  return (
    <div className="create-agent-page">
      <div className="create-agent-card">
        <div className="card-header">
          <div className="title-group">
            <span className="sparkle-icon">✨</span>
            <h2>Create New AI Agent</h2>
          </div>
          <p className="subtitle">
            Configure prompt boundaries, knowledge sources, and escalation guardrails.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="agent-form">
          {/* Agent Identity */}
          <div className="form-group">
            <label htmlFor="agentName">Agent Name</label>
            <input
              type="text"
              id="agentName"
              name="agentName"
              placeholder="e.g., Performance Review Assistant"
              value={formData.agentName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Role & System Instructions */}
          <div className="form-group">
            <label htmlFor="roleDescription">System Persona / Instructions</label>
            <textarea
              id="roleDescription"
              name="roleDescription"
              rows={4}
              placeholder="You are an AI assistant designed to help employees with..."
              value={formData.roleDescription}
              onChange={handleChange}
            />
          </div>

          {/* Knowledge Base Selection */}
          <div className="form-group">
            <label htmlFor="knowledgeBase">Indexed Knowledge Source</label>
            <select
              id="knowledgeBase"
              name="knowledgeBase"
              value={formData.knowledgeBase}
              onChange={handleChange}
            >
              <option value="Enterprise_Handbook_2026.pdf">
                Enterprise_Handbook_2026.pdf (124 chunks)
              </option>
              <option value="Benefits_Guide_v2.pdf">Benefits_Guide_v2.pdf (86 chunks)</option>
              <option value="Compliance_Policy_2026.pdf">
                Compliance_Policy_2026.pdf (210 chunks)
              </option>
            </select>
          </div>

          {/* Guardrails & Controls */}
          <div className="form-row">
            <div className="form-group half">
              <label htmlFor="confidenceThreshold">
                Confidence Cutoff ({formData.confidenceThreshold * 100}%)
              </label>
              <input
                type="range"
                id="confidenceThreshold"
                name="confidenceThreshold"
                min="0.5"
                max="1.0"
                step="0.05"
                value={formData.confidenceThreshold}
                onChange={handleChange}
              />
            </div>

            <div className="form-group half checkboxes">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="strictCitations"
                  checked={formData.strictCitations}
                  onChange={handleChange}
                />
                Strict Citation Mode
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="autoEscalation"
                  checked={formData.autoEscalation}
                  onChange={handleChange}
                />
                Auto-Escalate Low Confidence
              </label>
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button type="button" className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Deploy Agent
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}