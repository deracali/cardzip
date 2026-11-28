import React from 'react'


const stats = [
  {
    title: 'Overall Optimization Score',
    badge: '68% Score',
    badgeColor: 'emerald',
    value: '68%',
    valueColor: 'white',
    subtext: 'Needs critical updates',
    graphicType: 'bar',
  },
  {
    title: 'Missing Alt-Text',
    badge: 'Warning',
    badgeColor: 'amber',
    value: '1,200',
    valueColor: 'amber',
    subtext: 'Critical warning SKUs',
    graphicType: 'sparkline-down',
  },
  {
    title: 'Low SEO Score',
    badge: 'SEO Risk',
    badgeColor: 'amber',
    value: '450',
    valueColor: 'amber',
    subtext: 'SKUs requiring review',
    graphicType: 'sparkline-down',
  },
  {
    title: 'Unsynced Changes',
    badge: '82 Ready',
    badgeColor: 'emerald',
    value: '82',
    valueColor: 'white',
    subtext: 'Ready to sync to Shopify',
    graphicType: 'sparkline-up',
  },
]

export default function StatsOverview() {
  return (
    <div className="stats-grid">
      {stats.map((stat, idx) => (
        <div key={idx} className="stat-card">
          {/* Top Row: Title + Badge */}
          <div className="stat-header">
            <span className="stat-title">{stat.title}</span>
            <span className={`stat-badge ${stat.badgeColor}`}>
              {stat.badge}
            </span>
          </div>

          {/* Bottom Row: Value/Subtext + Sparkline */}
          <div className="stat-body">
            <div className="stat-meta">
              <div className={`stat-value ${stat.valueColor}`}>
                {stat.value}
              </div>
              <p className="stat-subtext">{stat.subtext}</p>
            </div>

            {/* Sparklines & Micro Bar Charts */}
            <div className="stat-graphic">
              {stat.graphicType === 'bar' && (
                <div className="micro-bars">
                  <span className="bar bar-1" />
                  <span className="bar bar-2" />
                  <span className="bar bar-3" />
                  <span className="bar bar-4" />
                </div>
              )}

              {stat.graphicType === 'sparkline-up' && (
                <svg className="sparkline-svg" viewBox="0 0 48 24" fill="none">
                  <path
                    d="M2 20 L16 16 L28 18 L46 4"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              )}

              {stat.graphicType === 'sparkline-down' && (
                <svg className="sparkline-svg" viewBox="0 0 48 24" fill="none">
                  <path
                    d="M2 4 L18 14 L30 12 L46 20"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}