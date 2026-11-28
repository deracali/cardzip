import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'


export default function ModelSettingsPanel() {
  const [selectedModel, setSelectedModel] = useState('GPT-4o')
  const [autoPush, setAutoPush] = useState(true)

  const [temperature, setTemperature] = useState(0.20)
  const [confidenceThreshold, setConfidenceThreshold] = useState(85)
  const [maxTokens, setMaxTokens] = useState(1024)

  return (
    <div className="model-settings-card">
      {/* Top Controls Row */}
      <div className="settings-top-row">
        <div className="model-selector-group">
          <span className="section-label">MODEL SETTINGS</span>

          {/* Active Model Selector */}
          <div className="select-dropdown-wrapper">
            <button className="model-dropdown-btn">
              <span className="status-dot-emerald" />
              <span>{selectedModel}</span>
              <ChevronDown size={14} className="dropdown-arrow" />
            </button>
          </div>

          {/* Alternate Models List */}
          <div className="model-fallback-tags">
            <span className="fallback-tag">Claude 3.5 Sonnet</span>
            <span className="tag-separator">•</span>
            <span className="fallback-tag">Gemini Pro</span>
          </div>
        </div>

        {/* Toggle Switch */}
        <div className="toggle-group">
          <span className="toggle-label">Auto-push to CRM</span>
          <button
            type="button"
            className={`toggle-switch ${autoPush ? 'active' : ''}`}
            onClick={() => setAutoPush(!autoPush)}
          >
            <span className="toggle-knob" />
          </button>
          <span className={`toggle-status ${autoPush ? 'enabled' : 'disabled'}`}>
            {autoPush ? 'Enabled' : 'Disabled'}
          </span>
        </div>
      </div>

      {/* Bottom Sliders Row */}
      <div className="settings-sliders-grid">
        {/* Slider 1: Temperature */}
        <div className="slider-control-box">
          <div className="slider-header">
            <span className="slider-label">Temperature</span>
            <span className="slider-value value-cyan">{temperature.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="custom-range range-cyan"
            style={{
              background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${temperature * 100}%, #1e293b ${temperature * 100}%, #1e293b 100%)`
            }}
          />
          <span className="slider-subtext">Deterministic extraction</span>
        </div>

        {/* Slider 2: Confidence Threshold */}
        <div className="slider-control-box">
          <div className="slider-header">
            <span className="slider-label">Confidence threshold</span>
            <span className="slider-value value-rose">{confidenceThreshold}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={confidenceThreshold}
            onChange={(e) => setConfidenceThreshold(parseInt(e.target.value, 10))}
            className="custom-range range-rose"
            style={{
              background: `linear-gradient(to right, #f43f5e 0%, #f43f5e ${confidenceThreshold}%, #1e293b ${confidenceThreshold}%, #1e293b 100%)`
            }}
          />
          <span className="slider-subtext">Below → human review</span>
        </div>

        {/* Slider 3: Max Tokens / Call */}
        <div className="slider-control-box">
          <div className="slider-header">
            <span className="slider-label">Max tokens / call</span>
            <span className="slider-value value-amber">{maxTokens.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="256"
            max="4096"
            step="128"
            value={maxTokens}
            onChange={(e) => setMaxTokens(parseInt(e.target.value, 10))}
            className="custom-range range-amber"
            style={{
              background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${((maxTokens - 256) / (4096 - 256)) * 100}%, #1e293b ${((maxTokens - 256) / (4096 - 256)) * 100}%, #1e293b 100%)`
            }}
          />
          <span className="slider-subtext">342 avg used</span>
        </div>
      </div>
    </div>
  )
}