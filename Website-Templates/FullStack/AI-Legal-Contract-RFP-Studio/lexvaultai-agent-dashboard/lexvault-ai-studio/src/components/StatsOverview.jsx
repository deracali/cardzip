import React from 'react'

const stats = [
  {
    title: 'ACTIVE PROPOSALS',
    value: '6',
    subtext: 'In progress',
    badge: '3 due this week',
  },
  {
    title: 'AVG. AUTO-DRAFT RATE',
    value: '88%',
    subtext: '✓ accuracy threshold',
  },
  {
    title: 'TIME SAVED',
    value: '42 hrs',
    subtext: 'this month',
    sparkline: true,
  },
  {
    title: 'KNOWLEDGE BASE',
    value: '142',
    subtext: 'documents indexed',
    secondaryStat: {
      value: '1,240',
      label: 'Extracted Clauses',
    },
  },
]

export default function StatsOverview() {
  return (
    <section className="stats-grid">
      {stats.map((stat, idx) => (
        <div key={idx} className="stat-card">
          <h4 className="stat-title">{stat.title}</h4>

          <div className="stat-body">
            <div className="stat-main">
              <h2 className="stat-number">{stat.value}</h2>
              <p className="stat-subtext">{stat.subtext}</p>
            </div>

            {/* Badge for Active Proposals */}
            {stat.badge && (
              <span className="stat-badge">{stat.badge}</span>
            )}

            {/* Sparkline chart for Time Saved */}
            {stat.sparkline && (
              <div className="stat-sparkline">
                <svg viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path
                    d="M0,25 L20,20 L40,26 L60,12 L80,18 L100,5"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}

            {/* Secondary counter for Knowledge Base */}
            {stat.secondaryStat && (
              <div className="stat-secondary">
                <span className="stat-secondary-val">{stat.secondaryStat.value}</span>
                <span className="stat-secondary-label">{stat.secondaryStat.label}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  )
}