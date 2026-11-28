import React from 'react'
import { Check, Sparkles } from 'lucide-react'


export default function LiveExecutionTrace({
  runNumber = '#8,412',
  tokens = '342',
  latency = '580ms',
  costPerCall = '$0.0012',
  onReview
}) {
  return (
    <div className="trace-card">
      {/* Header */}
      <div className="trace-header">
        <div className="trace-title-group">
          <h3 className="trace-title">Live Execution Trace</h3>
          <span className="live-badge">
            <span className="live-dot" />
            live
          </span>
        </div>
        <span className="run-number">run {runNumber}</span>
      </div>

      {/* Step 1: Audio Chunking */}
      <div className="step-card step-success">
        <div className="step-header">
          <div className="step-title-group">
            <Check size={13} className="icon-success" />
            <span className="step-title">
              STEP 1 • <strong>Audio Chunking Complete</strong>
            </span>
          </div>
          <span className="step-duration">12ms</span>
        </div>
      </div>

      {/* Step 2: Objection Identified */}
      <div className="step-card step-danger">
        <div className="step-header">
          <div className="step-title-group">
            <span className="bullet-danger">■</span>
            <span className="step-title">
              STEP 2 • <strong>Objection Identified</strong> →
            </span>
            <span className="tag-danger">Pricing / ROI</span>
          </div>
        </div>
        <p className="step-details">
          trigger: "pricing feels steep" + "CFO sign-off"
        </p>
      </div>

      {/* Step 3: Confidence Score */}
      <div className="step-card step-warning">
        <div className="step-header">
          <div className="step-title-group">
            <span className="bullet-warning">■</span>
            <span className="step-title">
              STEP 3 • <strong>Confidence Score: 94.2%</strong>
            </span>
          </div>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: '94.2%' }} />
        </div>
        <p className="step-details">
          threshold 85% → auto-pitch approved
        </p>
      </div>

      {/* Step 4: Counter-Pitch Injected */}
      <div className="step-card step-cyan">
        <div className="step-header">
          <div className="step-title-group">
            <Sparkles size={13} className="icon-cyan" />
            <span className="step-title">
              STEP 4 • <strong>Counter-Pitch Injected</strong>
            </span>
          </div>
        </div>
        <div className="quote-box">
          "Compare TCO against legacy setup — 3.2x ROI in 6 mo. PDF attached."
        </div>
      </div>

      {/* Override Alert Box */}
      <div className="override-card">
        <div className="override-left">
          <span className="override-dot" />
          <span className="override-text">Human-in-the-loop override available</span>
        </div>
        <button onClick={onReview} className="review-btn">
          Review
        </button>
      </div>

      {/* Bottom Summary Stats */}
      <div className="trace-footer-stats">
        <div className="stat-item">
          <span className="stat-value text-white">{tokens}</span>
          <span className="stat-label">Tokens</span>
        </div>
        <div className="stat-item border-x">
          <span className="stat-value text-cyan">{latency}</span>
          <span className="stat-label">Latency</span>
        </div>
        <div className="stat-item">
          <span className="stat-value text-emerald">{costPerCall}</span>
          <span className="stat-label">/ call</span>
        </div>
      </div>
    </div>
  )
}