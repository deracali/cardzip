import React from 'react'

const stats = [
  {
    title: 'TOTAL ACTIVE LISTINGS',
    value: '12',
    badge: '↗ +3 this month',
    subtext: 'Active Listings on portal',
  },
  {
    title: 'ASSETS GENERATED',
    value: '48',
    subtext: 'Generated graphics & copy',
    sparkline: true,
  },
  {
    title: 'TIME SAVED',
    value: '18.5 hrs',
    subtext: 'AI writing & scheduling tasks',
  },
  {
    title: 'API CREDITS',
    value: '14 / 20',
    subtext: 'Listings remaining this cycle',
    progress: 70,
  },
]

export default function StatsOverview() {
  return (
    <section className="stats-grid">
      {stats.map((stat, idx) => (
        <div key={idx} className="stat-card">
          <h4 className="stat-title">{stat.title}</h4>
          
          <div className="stat-value-container">
            <h2 className="stat-number">{stat.value}</h2>
            {stat.badge && <span className="stat-badge">{stat.badge}</span>}
          </div>

          <p className="stat-subtext">{stat.subtext}</p>

          {/* Sparkline chart for Assets Generated */}
          {stat.sparkline && (
            <div className="stat-sparkline">
              <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                <path
                  d="M0,15 L15,10 L30,17 L45,12 L60,16 L75,8 L90,14 L100,6"
                  fill="none"
                  stroke="#00d27a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}

          {/* Progress bar for API Credits */}
          {stat.progress && (
            <div className="stat-progress-bar">
              <div
                className="stat-progress-fill"
                style={{ width: `${stat.progress}%` }}
              ></div>
            </div>
          )}
        </div>
      ))}
    </section>
  )
}