import React from 'react'


export default function AgentMetricsWidget() {
  const chartBars = [
    { height: '25%' },
    { height: '40%' },
    { height: '30%' },
    { height: '60%' },
    { height: '45%' },
    { height: '75%' },
    { height: '50%' },
    { height: '90%', active: true },
    { height: '45%' },
    { height: '65%' },
    { height: '35%' },
    { height: '55%' },
  ]

  return (
    <div className="metrics-widget-container">
      {/* Top Row: KPI Cards Grid */}
      <div className="kpi-grid">
        {/* Latency Card */}
        <div className="kpi-card">
          <div className="kpi-header">
            <svg className="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>Latency</span>
          </div>
          <div className="kpi-value">
            412<span className="unit">ms</span>
          </div>
          <div className="kpi-badge positive">
            ↓ 18% faster
          </div>
        </div>

        {/* CSAT Card */}
        <div className="kpi-card highlighted">
          <div className="kpi-header orange">
            <svg className="kpi-icon" viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>CSAT</span>
          </div>
          <div className="kpi-value">
            4.9<span className="unit">/5</span>
          </div>
          <div className="kpi-badge warning">
            ★ Top 1%
          </div>
        </div>

        {/* Resolved Card */}
        <div className="kpi-card">
          <div className="kpi-header green">
            <svg className="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>Resolved</span>
          </div>
          <div className="kpi-value">
            94<span className="unit">%</span>
          </div>
          <div className="kpi-badge positive">
            ↑ +2.4pp
          </div>
        </div>
      </div>

      {/* Middle Panel: Token & Cost Tonight */}
      <div className="panel-card">
        <div className="panel-header">
          <span className="panel-title">Token & cost tonight</span>
          <span className="live-indicator">Live</span>
        </div>

        {/* Bar Chart Visualization */}
        <div className="bar-chart-container">
          {chartBars.map((bar, index) => (
            <div
              key={index}
              className={`chart-bar ${bar.active ? 'active-bar' : ''}`}
              style={{ height: bar.height }}
            ></div>
          ))}
        </div>

        {/* Token and Spend Summary Footer */}
        <div className="chart-footer">
          <div className="metric-col">
            <span className="metric-label">Prompt tokens</span>
            <span className="metric-value">128.4K / 200K</span>
          </div>
          <div className="metric-col right">
            <span className="metric-label">Spend</span>
            <span className="metric-value warning">$4.82 - on budget</span>
          </div>
        </div>
      </div>

      {/* Bottom Panel: Queued Jobs */}
      <div className="panel-card">
        <span className="panel-title mb-12">Queued jobs</span>

        <div className="jobs-list">
          {/* Job Item 1 */}
          <div className="job-row">
            <div className="job-info">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14" className="job-icon">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span className="job-name">Clip 2 - 18:03 — rendering</span>
            </div>
            <span className="job-status-percentage">82%</span>
          </div>

          {/* Job Item 2 */}
          <div className="job-row">
            <div className="job-info">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14" className="job-icon">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <span className="job-name">Blog draft - awaiting approval</span>
            </div>
            <button className="btn-review">Review</button>
          </div>
        </div>
      </div>
    </div>
  )
}