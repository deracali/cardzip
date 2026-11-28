import React from 'react';


const statsData = [
  {
    title: 'TOTAL CALLS PROCESSED',
    value: '12,480',
    badge: '+14%',
    subtext: '+14% vs last month',
    badgeType: 'green-text',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    iconBg: 'cyan',
    sparklineColor: '#00e5ff',
    sparklineGradientId: 'cyanGradient',
  },
  {
    title: 'AVG WIN-RATE UPLIFT',
    value: '+18.4%',
    valueColor: '#10b981',
    subtext: 'Across teams using AI coaching',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 15l-2 5l9-11h-7l2-5l-9 11h7z" />
      </svg>
    ),
    iconBg: 'green',
    sparklineColor: '#10b981',
    sparklineGradientId: 'greenGradient',
  },
  {
    title: 'OBJECTION FLAG RATE',
    value: '14.2%',
    badge: 'Budget / pricing',
    badgeType: 'amber-pill',
    subtext: '1,772 calls triggered counters',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    iconBg: 'amber',
    progressBar: {
      segments: [{ width: '40%', color: '#f59e0b' }],
    },
  },
  {
    title: 'INFRA COST VS BUDGET',
    value: '$1,840',
    mutedValue: '/ $2,500',
    subtext: '73.6% consumed · 9 days left',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    iconBg: 'gray',
    progressBar: {
      segments: [
        { width: '45%', color: '#00e5ff' },
        { width: '28.6%', color: '#10b981' },
      ],
      legend: [
        { label: 'Compute', color: '#00e5ff' },
        { label: 'LLM tokens', color: '#10b981' },
      ],
    },
  },
];

export default function StatsOverview() {
  return (
    <section className="stats-grid">
      {statsData.map((stat, idx) => (
        <div key={idx} className="stat-card">
          {/* Card Header */}
          <div className="stat-card-header">
            <h4 className="stat-title">{stat.title}</h4>
            <div className={`stat-icon-wrapper icon-bg-${stat.iconBg}`}>
              {stat.icon}
            </div>
          </div>

          {/* Stat Value Row */}
          <div className="stat-value-container">
            <h2 className="stat-number" style={{ color: stat.valueColor || '#ffffff' }}>
              {stat.value}
              {stat.mutedValue && <span className="stat-muted-text"> {stat.mutedValue}</span>}
            </h2>

            {stat.badge && (
              <span className={`stat-badge badge-${stat.badgeType}`}>
                {stat.badgeType === 'green-text' && (
                  <svg className="badge-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="18 15 12 9 6 15" />
                  </svg>
                )}
                {stat.badge}
              </span>
            )}
          </div>

          {/* Subtext */}
          <p className="stat-subtext">{stat.subtext}</p>

          {/* Sparkline Visual */}
          {stat.sparklineColor && (
            <div className="stat-sparkline">
              <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="sparkline-svg">
                <defs>
                  <linearGradient id={stat.sparklineGradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={stat.sparklineColor} stopOpacity="0.25" />
                    <stop offset="100%" stopColor={stat.sparklineColor} stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,32 Q25,28 50,30 T100,24 T150,22 T200,8 L200,40 L0,40 Z"
                  fill={`url(#${stat.sparklineGradientId})`}
                />
                <path
                  d="M0,32 Q25,28 50,30 T100,24 T150,22 T200,8"
                  fill="none"
                  stroke={stat.sparklineColor}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}

          {/* Progress Bar Visual */}
          {stat.progressBar && (
            <div className="stat-progress-section">
              <div className="stat-progress-track">
                {stat.progressBar.segments.map((seg, sIdx) => (
                  <div
                    key={sIdx}
                    className="stat-progress-fill"
                    style={{ width: seg.width, backgroundColor: seg.color }}
                  ></div>
                ))}
              </div>

              {/* Legend (if available) */}
              {stat.progressBar.legend && (
                <div className="stat-legend">
                  {stat.progressBar.legend.map((item, lIdx) => (
                    <div key={lIdx} className="legend-item">
                      <span className="legend-dot" style={{ backgroundColor: item.color }}></span>
                      <span className="legend-label">{item.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}