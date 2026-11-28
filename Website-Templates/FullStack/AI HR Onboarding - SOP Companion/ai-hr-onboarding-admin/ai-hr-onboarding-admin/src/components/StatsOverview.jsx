import React from 'react'
import { Files, RefreshCw, Activity, AlertTriangle } from 'lucide-react'


const statsData = [
  {
    title: 'Total Ingested Docs',
    value: '142',
    badge: '+12 this week',
    icon: Files,
    iconColor: '#a5b4fc',
    iconBg: 'rgba(99, 102, 241, 0.15)',
    barColor: '#6366f1',
    barFill: '65%',
  },
  {
    title: 'Active Connectors',
    value: '4',
    badge: '1 syncing now',
    icon: RefreshCw,
    iconColor: '#34d399',
    iconBg: 'rgba(16, 185, 129, 0.15)',
    barColor: '#10b981',
    barFill: '40%',
  },
  {
    title: 'Sync Health Rate',
    value: '98.4%',
    badge: '+0.8% MoM',
    icon: Activity,
    iconColor: '#34d399',
    iconBg: 'rgba(16, 185, 129, 0.15)',
    barColor: '#10b981',
    barFill: '90%',
  },
  {
    title: 'Knowledge Gap Alerts',
    value: '3',
    badge: '2 high priority',
    icon: AlertTriangle,
    iconColor: '#fbbf24',
    iconBg: 'rgba(245, 158, 11, 0.15)',
    barColor: '#f59e0b',
    barFill: '35%',
  },
]

export default function StatsOverview() {
  return (
    <section className="stats-overview-grid">
      {statsData.map((stat, idx) => {
        const IconComp = stat.icon
        return (
          <div key={idx} className="stat-card">
            {/* Header: Icon Pill & Capsule Badge */}
            <div className="stat-card-header">
              <div
                className="stat-icon-wrapper"
                style={{
                  backgroundColor: stat.iconBg,
                  color: stat.iconColor,
                }}
              >
                <IconComp size={15} />
              </div>
              <span className="stat-badge">{stat.badge}</span>
            </div>

            {/* Content: Metric Value & Title */}
            <div className="stat-card-body">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-title">{stat.title}</div>
            </div>

            {/* Bottom Indicator Track */}
            <div className="stat-progress-track">
              <div
                className="stat-progress-fill"
                style={{
                  width: stat.barFill,
                  backgroundColor: stat.barColor,
                }}
              />
            </div>
          </div>
        )
      })}
    </section>
  )
}