import React from 'react'
import { Info } from 'lucide-react'


export default function CostBreakdownChart() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">Telecom & AI Cost Breakdown</h3>
        <button className="info-icon-btn" aria-label="More Info">
          <Info size={16} />
        </button>
      </div>

      <div className="chart-container">
        <svg className="line-chart-svg" viewBox="0 0 500 160" preserveAspectRatio="none">
          {/* Horizontal Gridlines */}
          <line x1="0" y1="30" x2="500" y2="30" className="chart-gridline" />
          <line x1="0" y1="80" x2="500" y2="80" className="chart-gridline" />
          <line x1="0" y1="130" x2="500" y2="130" className="chart-gridline" />

          {/* Twilio Voice/SMS (Orange) */}
          <polyline
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            points="10,135 85,100 160,125 235,105 310,85 385,60 490,10"
          />

          {/* Meta WhatsApp API (Grey) */}
          <polyline
            fill="none"
            stroke="#9ca3af"
            strokeWidth="2"
            points="10,135 85,105 160,80 235,100 310,75 385,65 490,10"
          />

          {/* Gemini Token Cost (Green) */}
          <polyline
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            points="10,135 85,120 160,100 235,85 310,65 385,40 490,10"
          />
        </svg>

        {/* X-Axis Labels */}
        <div className="chart-x-axis">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
          <span>Jul</span>
        </div>
      </div>

      {/* Legend Footer */}
      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-dot bg-amber" />
          <span>Twilio Voice/SMS</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot bg-grey" />
          <span>Meta WhatsApp API</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot bg-emerald" />
          <span>Gemini Token Cost</span>
        </div>
      </div>
    </div>
  )
}