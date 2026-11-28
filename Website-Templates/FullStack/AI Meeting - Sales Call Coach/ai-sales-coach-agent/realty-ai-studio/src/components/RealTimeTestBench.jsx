import React, { useState } from 'react'
import { Play, CornerDownLeft } from 'lucide-react'


export default function RealTimeTestBench({
  onRunSimulation,
  sampleTranscript = [
    { role: 'Rep', text: '"Our platform cuts ramp time 40%..."', type: 'normal' },
    { role: 'Prospect', text: '"Sounds good, but pricing feels steep vs our legacy setup. Need CFO sign-off anyway."', type: 'objection' },
    { role: 'Rep', text: '"Totally get it — can I walk you through TCO?"', type: 'normal' }
  ]
}) {
  const [inputText, setInputText] = useState('')

  const handleSimulate = () => {
    if (onRunSimulation) {
      onRunSimulation(inputText || sampleTranscript)
    }
  }

  return (
    <div className="test-bench-card">
      {/* Header */}
      <div className="test-bench-header">
        <div className="title-group">
          <span className="status-dot-emerald" />
          <h3 className="test-bench-title">Real-Time Test Bench</h3>
        </div>
        <span className="dry-run-tag">dry-run</span>
      </div>

      {/* Sample Transcript Box */}
      <div className="transcript-container">
        <span className="transcript-label">SAMPLE TRANSCRIPT</span>
        <div className="transcript-body">
          {sampleTranscript.map((line, index) => (
            <p key={index} className="transcript-line">
              <span className="speaker-role">{line.role}: </span>
              <span className={`speaker-text ${line.type === 'objection' ? 'text-highlight-red' : ''}`}>
                {line.text}
              </span>
            </p>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <button className="run-simulation-btn" onClick={handleSimulate}>
        <Play size={14} className="fill-current" />
        <span>Run Agent Simulation</span>
      </button>

      {/* Input Field */}
      <div className="transcript-input-wrapper">
        <input
          type="text"
          placeholder="Paste transcript..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="transcript-input"
        />
        <button className="input-submit-btn" aria-label="Submit transcript">
          <CornerDownLeft size={13} />
        </button>
      </div>
    </div>
  )
}