import React from 'react';

const modelData = [
  {
    id: 1,
    name: 'Whisper Transcription',
    speed: '1.4x',
    progress: 42,
    color: 'cyan',
    stats: '2.1M min · err 0.12%',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      </svg>
    ),
  },
  {
    id: 2,
    name: 'LLM Response Gen',
    speed: '2.8x',
    progress: 60,
    color: 'amber',
    stats: '48.6M tok · err 0.41%',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
];

export default function AIModelLatency() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">AI Model Latency & Tokens</h3>
        <span className="status-indicator-text">
          <span className="status-dot"></span> Healthy
        </span>
      </div>

      <div className="model-list">
        {modelData.map((item) => (
          <div key={item.id} className="model-item">
            <div className="model-header">
              <div className="model-title-group">
                <span className="model-icon">{item.icon}</span>
                <span className="model-name">{item.name}</span>
              </div>
              <span className={`model-speed ${item.color}`}>{item.speed}</span>
            </div>

            <div className="progress-track">
              <div
                className={`progress-fill ${item.color}`}
                style={{ width: `${item.progress}%` }}
              ></div>
            </div>

            <span className="model-stats">{item.stats}</span>
          </div>
        ))}
      </div>
    </div>
  );
}