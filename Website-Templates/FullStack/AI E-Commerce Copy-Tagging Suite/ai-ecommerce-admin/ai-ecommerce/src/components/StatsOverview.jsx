import React from 'react';

const stats = [
  {
    title: 'SaaS MRR',
    badge: '+18% YoY',
    value: '$38,400',
    subtext: '+$5,800 vs last month',
    strokeColor: '#10b981',
    linePath: 'M0,16 L20,12 L40,8 L60,2',
  },
  {
    title: 'Connected Stores',
    badge: '+8 New',
    value: '142 Active',
    subtext: 'Shopify Merchants',
    strokeColor: '#00bac6',
    linePath: 'M0,18 L18,14 L38,9 L60,3',
  },
  {
    title: 'Total SKUs Processed',
    badge: '+12% MoM',
    value: '184,000',
    subtext: 'Generated copy elements',
    strokeColor: '#a855f7',
    linePath: 'M0,17 L22,13 L42,9 L60,3',
  },
  {
    title: 'Active Churn Rate',
    badge: '-0.3%',
    value: '0.9%',
    subtext: 'Industry leading metrics',
    strokeColor: '#10b981',
    linePath: 'M0,3 L25,9 L45,14 L60,18',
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
            <span className="lex-stat-badge">{stat.badge}</span>
          </div>

          {/* Card Body & Visuals */}
          <div className="lex-stat-body">
            <div className="lex-stat-content">
              <div className="lex-stat-value">{stat.value}</div>
              <div className="lex-stat-subtext">{stat.subtext}</div>
            </div>

            {/* Sparkline Graphic */}
            <div className="lex-stat-graphic">
              <svg viewBox="0 0 60 20" className="lex-sparkline-svg">
                <path
                  d={stat.linePath}
                  fill="none"
                  stroke={stat.strokeColor}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}