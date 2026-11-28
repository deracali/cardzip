import React from 'react'
import { BarChart2 } from 'lucide-react'


const metricsData = [
  { timeframe: 'Last 1h', latencyPct: 58, latencyVal: '640ms', connPct: 88, connVal: '99.4%' },
  { timeframe: 'Last 6h', latencyPct: 68, latencyVal: '700ms', connPct: 87, connVal: '98.9%' },
  { timeframe: 'Last 24h', latencyPct: 72, latencyVal: '820ms', connPct: 88, connVal: '99.1%' },
  { timeframe: 'Last 7d', latencyPct: 78, latencyVal: '890ms', connPct: 87, connVal: '98.6%' },
]

export default function LatencyConnectionMetrics() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">Lead Bridge Latency & Connection Rate</h3>
        <BarChart2 size={16} className="text-zinc-500" />
      </div>

      <div className="metrics-list">
        {metricsData.map((row, idx) => (
          <div key={idx} className="metric-row">
            <span className="metric-timeframe">{row.timeframe}</span>
            <div className="metric-bars">
              {/* Latency Bar (Orange) */}
              <div className="bar-wrapper">
                <div className="bar-track">
                  <div className="bar-fill bg-amber" style={{ width: `${row.latencyPct}%` }} />
                </div>
                <span className="bar-value">{row.latencyVal}</span>
              </div>

              {/* Connection Rate Bar (Green) */}
              <div className="bar-wrapper">
                <div className="bar-track">
                  <div className="bar-fill bg-emerald" style={{ width: `${row.connPct}%` }} />
                </div>
                <span className="bar-value">{row.connVal}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Legend Footer */}
      <div className="chart-legend mt-4">
        <div className="legend-item">
          <span className="legend-indicator bg-amber" />
          <span>Bridge Latency (ms)</span>
        </div>
        <div className="legend-item">
          <span className="legend-indicator bg-emerald" />
          <span>Call Connection Rate (%)</span>
        </div>
      </div>
    </div>
  )
}