import React from 'react';

export default function CostComparisonChart() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  return (
    <div className="cost-chart-card">
      {/* Chart Header */}
      <div className="cost-chart-header">
        <div className="title-group">
          <h3 className="chart-title">Vision API vs Gemini Text Generation Costs</h3>
          <p className="chart-subtitle">Operational computational expense breakdown (YTD)</p>
        </div>

        {/* Legend */}
        <div className="chart-legend">
          <div className="legend-item">
            <span className="legend-dot vision-dot" />
            <span>Vision API</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot gemini-dot" />
            <span>Gemini Text</span>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="chart-wrapper">
        {/* Y-Axis Labels */}
        <div className="y-axis">
          <span>$5,000</span>
          <span>$3,000</span>
          <span>$1,000</span>
          <span>$0</span>
        </div>

        {/* SVG Graph Area */}
        <div className="graph-container">
          <svg viewBox="0 0 500 200" className="chart-svg" preserveAspectRatio="none">
            {/* Horizontal Gridlines */}
            <line x1="0" y1="20" x2="500" y2="20" className="grid-line" />
            <line x1="0" y1="73" x2="500" y2="73" className="grid-line" />
            <line x1="0" y1="126" x2="500" y2="126" className="grid-line" />
            <line x1="0" y1="180" x2="500" y2="180" className="grid-line" />

            {/* Vertical Gridlines */}
            {months.map((_, i) => (
              <line
                key={i}
                x1={i * 100 + 10}
                y1="0"
                x2={i * 100 + 10}
                y2="200"
                className="grid-line-vert"
              />
            ))}

            {/* Diamond Polygon Backdrop Overlay */}
            <polygon
              points="0,110 250,20 500,110 250,190"
              fill="rgba(30, 58, 138, 0.18)"
              stroke="rgba(56, 189, 248, 0.08)"
              strokeWidth="1"
            />

            {/* Vision API Trendline (Cyan) */}
            <path
              d="M 10,165 L 110,150 L 210,130 L 310,155 L 410,110 L 500,80"
              fill="none"
              stroke="#00bac6"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Gemini Text Trendline (Purple) */}
            <path
              d="M 10,175 L 110,165 L 210,145 L 310,120 L 410,115 L 500,95"
              fill="none"
              stroke="#a855f7"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* X-Axis Labels */}
          <div className="x-axis">
            {months.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}