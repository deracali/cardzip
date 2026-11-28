import React from 'react'
import { DollarSign, Users, Zap, Phone } from 'lucide-react'


const stats = [
  {
    title: 'MRR',
    value: '$32,600',
    highlight: '+22% MoM',
    subtext: 'vs last month',
    highlightType: 'emerald',
    icon: DollarSign,
    iconBg: 'emerald-badge',
  },
  {
    title: 'ACTIVE TENANTS',
    value: '84',
    highlight: 'Scale up',
    subtext: 'Local Service Businesses',
    highlightType: 'emerald',
    icon: Users,
    iconBg: 'blue-badge',
  },
  {
    title: 'AVG. RESPONSE TIME',
    value: '0.82s',
    highlight: '-12ms optimal',
    subtext: 'Inbound trigger to dial out',
    highlightType: 'amber',
    icon: Zap,
    iconBg: 'amber-badge',
  },
  {
    title: 'TOTAL LEADS PROCESSED',
    value: '48,200',
    highlight: 'High Vol',
    subtext: 'Inbound Calls / Messages',
    highlightType: 'emerald',
    icon: Phone,
    iconBg: 'purple-badge',
  },
]

export default function StatsOverview() {
  return (
    <section className="lex-stats-grid">
      {stats.map((stat, idx) => {
        const Icon = stat.icon
        return (
          <div key={idx} className="lex-stat-card">
            {/* Header: Title + Right Icon Badge */}
            <div className="lex-stat-header">
              <span className="lex-stat-title">{stat.title}</span>
              <div className={`lex-icon-badge ${stat.iconBg}`}>
                <Icon size={16} />
              </div>
            </div>

            {/* Main Value */}
            <div className="lex-stat-value">{stat.value}</div>

            {/* Subtext Footer with Highlight Prefix */}
            <div className="lex-stat-footer">
              <span className={`lex-highlight ${stat.highlightType}`}>
                {stat.highlight}
              </span>
              <span className="lex-stat-subtext">{stat.subtext}</span>
            </div>
          </div>
        )
      })}
    </section>
  )
}