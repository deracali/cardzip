import React from 'react'
import { AlertTriangle, TrendingDown, RefreshCw } from 'lucide-react'

const stats = [
  {
    title: 'Overall Optimization Score',
    value: '68%',
    subtext: 'Needs critical updates',
    type: 'progress',
    accentColor: '#a855f7',
  },
  {
    title: 'Missing Alt-Text',
    value: '1,200 SKUs',
    subtext: 'Critical warning',
    type: 'icon',
    icon: AlertTriangle,
    accentColor: '#f59e0b',
  },
  {
    title: 'Low SEO Score',
    value: '450 SKUs',
    subtext: 'SEO risk',
    type: 'icon',
    icon: TrendingDown,
    accentColor: '#f97316',
  },
  {
    title: 'Unsynced Changes',
    value: '82 Ready',
    subtext: 'Ready to Shopify',
    type: 'icon',
    icon: RefreshCw,
    accentColor: '#10b981',
  },
]

export default function StatsOverview() {
  return (
    <section className="stats-grid">
      {stats.map((stat, idx) => {
        const IconComponent = stat.icon
        return (
          <div key={idx} className="stat-card">
            <div className="stat-content">
              <span className="stat-title">{stat.title}</span>
              <h2 className="stat-value">{stat.value}</h2>
              <div className="stat-status">
                <span
                  className="status-dot"
                  style={{ backgroundColor: stat.accentColor }}
                />
                <span className="stat-subtext">{stat.subtext}</span>
              </div>
            </div>

            {/* Circular Progress Ring */}
            {stat.type === 'progress' && (
              <div className="stat-graphic progress-ring">
                <svg width="44" height="44" viewBox="0 0 44 44">
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    className="ring-bg"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    className="ring-fill"
                  />
                </svg>
                <span className="ring-text">68%</span>
              </div>
            )}

            {/* Icon Badge */}
            {stat.type === 'icon' && (
              <div
                className="stat-graphic icon-badge"
                style={{
                  backgroundColor: `${stat.accentColor}1A`,
                  color: stat.accentColor,
                }}
              >
                <IconComponent size={18} />
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}