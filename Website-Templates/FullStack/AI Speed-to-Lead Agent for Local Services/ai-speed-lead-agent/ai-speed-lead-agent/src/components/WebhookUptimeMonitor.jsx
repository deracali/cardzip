import React from 'react'


const channels = [
  { name: 'Google Local Services Ads', uptime: '99.9% Uptime', errorIdx: 22 },
  { name: 'Facebook Lead Ads', uptime: '99.8% Uptime', errorIdx: 8 },
  { name: 'Website Forms', uptime: '99.9% Uptime', errorIdx: -1 },
]

export default function WebhookUptimeMonitor() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">Webhook Ingestion Health</h3>
        <div className="status-indicator">
          <span className="status-dot bg-emerald" />
          <span className="text-emerald text-xs">All systems nominal</span>
        </div>
      </div>

      <div className="uptime-list">
        {channels.map((channel, cIdx) => (
          <div key={cIdx} className="uptime-row">
            <div className="uptime-header">
              <span className="uptime-title">
                <span className="status-dot bg-emerald inline-dot" />
                {channel.name}
              </span>
              <span className="uptime-value">{channel.uptime}</span>
            </div>

            {/* Block Bar Grid */}
            <div className="blocks-grid">
              {Array.from({ length: 30 }).map((_, blockIdx) => (
                <span
                  key={blockIdx}
                  className={`uptime-block ${blockIdx === channel.errorIdx ? 'block-amber' : 'block-emerald'}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}