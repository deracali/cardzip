import React from 'react';


const stats = [
  {
    title: 'TOTAL ACTIVE LISTINGS',
    value: '12',
    badge: '+14%',
    subtext: 'vs last month',
    sparkline: true,
  },
  {
    title: 'ASSETS GENERATED',
    value: '48',
    topSubtext: '92% utilization',
    subtext: 'Generated graphics & copy',
    bars: true,
  },
  {
    title: 'TIME SAVED',
    value: '18.5 hrs',
    subtext: 'AI writing & scheduling tasks',
    trendIcon: true,
  },
  {
    title: 'API CREDITS',
    value: '14 / 20',
    subtext: 'Listings remaining this cycle',
    progress: 70,
  },
];

export default function StatsOverview() {
  return (
    <section className="lex-stats-grid">
      {stats.map((stat, idx) => (
        <div key={idx} className="lex-stat-card">
          {/* Card Top Header */}
          <div className="lex-stat-header">
            <span className="lex-stat-title">{stat.title}</span>
            {stat.badge && <span className="lex-stat-badge">{stat.badge}</span>}
            {stat.topSubtext && <span className="lex-stat-top-subtext">{stat.topSubtext}</span>}
          </div>

          {/* Card Body & Footer Visuals */}
          <div className="lex-stat-body">
            <div className="lex-stat-content">
              <div className="lex-stat-value">{stat.value}</div>
              <div className="lex-stat-subtext">{stat.subtext}</div>
            </div>

            {/* Sparkline Graphic (Bottom Right) */}
            {stat.sparkline && (
              <div className="lex-stat-graphic">
                <svg viewBox="0 0 60 20" className="lex-sparkline-svg">
                  <path
                    d="M0,15 L12,11 L24,16 L36,9 L48,12 L60,4"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}

            {/* Bar Indicator Graphic (Bottom Right) */}
            {stat.bars && (
              <div className="lex-stat-graphic lex-bars-graphic">
                <span className="lex-bar" style={{ height: '30%' }}></span>
                <span className="lex-bar" style={{ height: '50%' }}></span>
                <span className="lex-bar" style={{ height: '80%' }}></span>
                <span className="lex-bar" style={{ height: '100%' }}></span>
              </div>
            )}

            {/* Trend Arrow Icon (Bottom Right) */}
            {stat.trendIcon && (
              <div className="lex-stat-graphic">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </div>
            )}

            {/* Progress Bar (Bottom Right) */}
            {stat.progress && (
              <div className="lex-stat-graphic lex-progress-container">
                <div className="lex-progress-bar">
                  <div className="lex-progress-fill" style={{ width: `${stat.progress}%` }}></div>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}