import React, { useState } from 'react';


const initialModels = [
  {
    id: 'gpt-4o',
    name: 'GPT-4o (Omni)',
    provider: 'OpenAI',
    type: 'Primary Reasoning Engine',
    latency: '142ms',
    status: 'Active',
    costPer1k: '$0.0050',
  },
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    type: 'Real-time Objection Detection',
    latency: '98ms',
    status: 'Active',
    costPer1k: '$0.0030',
  },
  {
    id: 'whisper-v3',
    name: 'Whisper Large v3',
    provider: 'Deepgram / Local',
    type: 'Speech-to-Text Transcription',
    latency: '45ms',
    status: 'Active',
    costPer1k: '$0.0006',
  },
];

const initialRules = [
  {
    id: 1,
    name: 'Competitor Price Objection Trigger',
    category: 'Sales Coaching',
    threshold: '0.85 Confidence',
    action: 'Surface Pricing Matrix Tooltip',
    status: 'Enabled',
  },
  {
    id: 2,
    name: 'Security & Compliance Guardrail',
    category: 'Governance',
    threshold: '1.00 Match',
    action: 'Redact SSN & Credit Card Details',
    status: 'Enabled',
  },
  {
    id: 3,
    name: 'Buying Intent Detection',
    category: 'Deal Intelligence',
    threshold: '0.75 Confidence',
    action: 'Tag High Priority in CRM Sync',
    status: 'Disabled',
  },
];

export default function AIModelsPromptRules() {
  const [models] = useState(initialModels);
  const [rules, setRules] = useState(initialRules);
  const [activeTab, setActiveTab] = useState('models');
  const [systemPrompt, setSystemPrompt] = useState(
    `You are an AI sales coach analyzing live call transcripts in real time. 
Provide concise, actionable recommendations for sales reps when objections regarding budget, timeline, or decision-makers arise. Keep responses under 20 words.`
  );

  const toggleRule = (id) => {
    setRules(
      rules.map((rule) =>
        rule.id === id
          ? { ...rule, status: rule.status === 'Enabled' ? 'Disabled' : 'Enabled' }
          : rule
      )
    );
  };

  return (
    <div className="prompt-rules-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">AI Models & Prompt Rules</h1>
          <p className="page-subtitle">
            Configure LLM engines, latency priorities, and real-time coaching triggers
          </p>
        </div>
        <button className="btn-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Custom Rule
        </button>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="sub-tabs">
        <button
          className={`tab-btn ${activeTab === 'models' ? 'active' : ''}`}
          onClick={() => setActiveTab('models')}
        >
          Model Architecture
        </button>
        <button
          className={`tab-btn ${activeTab === 'prompt' ? 'active' : ''}`}
          onClick={() => setActiveTab('prompt')}
        >
          System Prompt Engine
        </button>
        <button
          className={`tab-btn ${activeTab === 'rules' ? 'active' : ''}`}
          onClick={() => setActiveTab('rules')}
        >
          Objection & Trigger Rules
        </button>
      </div>

      {/* Tab Content: Models */}
      {activeTab === 'models' && (
        <div className="models-grid">
          {models.map((model) => (
            <div className="model-card" key={model.id}>
              <div className="model-header">
                <div>
                  <span className="model-provider">{model.provider}</span>
                  <h3 className="model-title">{model.name}</h3>
                </div>
                <span className="status-badge active">{model.status}</span>
              </div>
              <p className="model-type">{model.type}</p>
              <div className="model-metrics">
                <div className="metric">
                  <span className="metric-label">Avg. Latency</span>
                  <span className="metric-value cyan">{model.latency}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Cost / 1k Tokens</span>
                  <span className="metric-value">{model.costPer1k}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content: System Prompt */}
      {activeTab === 'prompt' && (
        <div className="prompt-editor-card">
          <div className="editor-header">
            <h3>Global Coaching Persona & System Instructions</h3>
            <span className="editor-tag">Live Context Window: 128k</span>
          </div>
          <textarea
            className="prompt-textarea"
            rows="8"
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
          />
          <div className="editor-footer">
            <span className="text-muted">Changes take effect on all active call streams immediately.</span>
            <button className="btn-primary">Save Changes</button>
          </div>
        </div>
      )}

      {/* Tab Content: Trigger Rules */}
      {activeTab === 'rules' && (
        <div className="rules-table-container">
          <table className="rules-table">
            <thead>
              <tr>
                <th>RULE NAME</th>
                <th>CATEGORY</th>
                <th>TRIGGER THRESHOLD</th>
                <th>ACTION TAIL</th>
                <th>STATUS</th>
                <th className="text-right">TOGGLE</th>
              </tr>
            </thead>
            <tbody>
              {rules.map((rule) => (
                <tr key={rule.id}>
                  <td className="font-semibold">{rule.name}</td>
                  <td><span className="category-tag">{rule.category}</span></td>
                  <td className="text-muted">{rule.threshold}</td>
                  <td>{rule.action}</td>
                  <td>
                    <span className={`status-pill ${rule.status.toLowerCase()}`}>
                      <span className="dot"></span>
                      {rule.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <button
                      className={`toggle-btn ${rule.status.toLowerCase()}`}
                      onClick={() => toggleRule(rule.id)}
                    >
                      {rule.status === 'Enabled' ? 'Disable' : 'Enable'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}