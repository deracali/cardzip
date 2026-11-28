import React, { useState } from 'react'
import {
  Sparkles,
  Sliders,
  Play,
  Save,
  Plus,
  Copy,
  Code2,
  Check,
  ChevronRight,
  RefreshCw,
  Zap
} from 'lucide-react'


export default function AIModelsPromptsPage() {
  const [selectedPrompt, setSelectedPrompt] = useState('transcription-summary')
  const [temperature, setTemperature] = useState(0.7)
  const [maxTokens, setMaxTokens] = useState(2048)
  const [topP, setTopP] = useState(0.9)
  const [copied, setCopied] = useState(false)

  const promptTemplates = [
    { id: 'transcription-summary', name: 'Media Transcription Summary', version: 'v2.4', model: 'GPT-4o', updated: '2h ago' },
    { id: 'metadata-extractor', name: 'Video Metadata Extractor', version: 'v1.8', model: 'Claude 3.5 Sonnet', updated: '1d ago' },
    { id: 'sub-translator', name: 'Subtitle Translation & Formatting', version: 'v3.1', model: 'GPT-4o-mini', updated: '3d ago' },
    { id: 'audio-diarization', name: 'Speaker Diarization Cleanup', version: 'v1.0', model: 'Whisper L + GPT-4o', updated: '5d ago' }
  ]

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="dashboard-page models-prompts-page">
      {/* Top Header */}
      <header className="page-header">
        <div className="header-left">
          <h1 className="page-title">AI Models &amp; Prompt Engineering</h1>
          <p className="page-subtitle">
            Manage System Prompts, hyperparameter tuning, and cross-model test deployments.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Code2 size={14} />
            <span>API Specs</span>
          </button>
          <button className="btn-primary">
            <Plus size={14} />
            <span>New Prompt Template</span>
          </button>
        </div>
      </header>

      {/* Main Grid: Prompt List & Editor Grid */}
      <div className="prompt-editor-layout">
        {/* Left Sidebar: Prompt Templates */}
        <div className="prompt-sidebar-card">
          <div className="sidebar-header">
            <h3 className="card-block-title">Prompt Templates</h3>
            <span className="count-tag">4 Active</span>
          </div>

          <div className="prompt-list">
            {promptTemplates.map((prompt) => (
              <div
                key={prompt.id}
                className={`prompt-item ${selectedPrompt === prompt.id ? 'active' : ''}`}
                onClick={() => setSelectedPrompt(prompt.id)}
              >
                <div className="prompt-item-header">
                  <span className="prompt-name">{prompt.name}</span>
                  <span className="prompt-version">{prompt.version}</span>
                </div>
                <div className="prompt-item-meta">
                  <span className="prompt-model-badge">{prompt.model}</span>
                  <span className="prompt-updated">{prompt.updated}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center: System & User Prompt Workspace */}
        <div className="prompt-workspace-card">
          <div className="workspace-header">
            <div className="workspace-title-group">
              <Sparkles size={16} className="text-amber" />
              <h3 className="card-block-title">Media Transcription Summary</h3>
              <span className="version-pill">v2.4 (Production)</span>
            </div>
            <div className="workspace-actions">
              <button className="btn-icon" onClick={handleCopy} title="Copy System Prompt">
                {copied ? <Check size={14} className="text-green" /> : <Copy size={14} />}
              </button>
              <button className="btn-secondary btn-sm">
                <Save size={13} />
                <span>Save Draft</span>
              </button>
              <button className="btn-primary btn-sm">
                <Play size={13} />
                <span>Test Execution</span>
              </button>
            </div>
          </div>

          <div className="prompt-editor-section">
            <label className="editor-label">SYSTEM INSTRUCTIONS</label>
            <textarea
              className="prompt-textarea system-prompt"
              rows={6}
              defaultValue={`You are an expert video content analyzer and transcription processor. 
Analyze the provided transcript and perform the following:
1. Extract concise key topic timestamps.
2. Generate a 3-paragraph executive summary suitable for media publications.
3. Identify main speaker tones and key action items.`}
            />
          </div>

          <div className="prompt-editor-section">
            <label className="editor-label">VARIABLE INPUT TEST BENCH ({`{{ transcript_input }}`})</label>
            <textarea
              className="prompt-textarea input-prompt"
              rows={5}
              placeholder="Paste raw transcript sample here to test output parsing..."
            />
          </div>
        </div>

        {/* Right Sidebar: Hyperparameters & Model Config */}
        <div className="parameters-sidebar-card">
          <div className="sidebar-header">
            <h3 className="card-block-title">Hyperparameters</h3>
            <Sliders size={14} className="text-muted" />
          </div>

          <div className="param-group">
            <label className="param-label">Target Model</label>
            <select className="param-select">
              <option value="gpt-4o">GPT-4o (Omni)</option>
              <option value="claude-3-5">Claude 3.5 Sonnet</option>
              <option value="whisper-l">Whisper Large v3</option>
              <option value="gpt-4o-mini">GPT-4o Mini</option>
            </select>
          </div>

          <div className="param-group">
            <div className="slider-header">
              <label className="param-label">Temperature</label>
              <span className="slider-val">{temperature}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="param-slider"
            />
            <span className="param-help">Lower values produce focused, deterministic outputs.</span>
          </div>

          <div className="param-group">
            <div className="slider-header">
              <label className="param-label">Max Response Tokens</label>
              <span className="slider-val">{maxTokens}</span>
            </div>
            <input
              type="range"
              min="256"
              max="4096"
              step="128"
              value={maxTokens}
              onChange={(e) => setMaxTokens(parseInt(e.target.value, 10))}
              className="param-slider"
            />
          </div>

          <div className="param-group">
            <div className="slider-header">
              <label className="param-label">Top P</label>
              <span className="slider-val">{topP}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={topP}
              onChange={(e) => setTopP(parseFloat(e.target.value))}
              className="param-slider"
            />
          </div>

          <div className="deployment-box">
            <div className="deploy-box-header">
              <Zap size={14} className="text-amber" />
              <span>Routing Rules</span>
            </div>
            <p className="deploy-box-text">Auto-fallback to Claude 3.5 Sonnet if latency exceeds 2.5s.</p>
          </div>
        </div>
      </div>
    </div>
  )
}