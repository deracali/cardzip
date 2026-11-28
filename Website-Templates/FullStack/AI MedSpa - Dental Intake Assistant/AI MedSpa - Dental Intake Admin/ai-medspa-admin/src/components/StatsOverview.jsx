import React from 'react';
import { Sparkles } from 'lucide-react';


const statsData = [
  {
    id: 'consults',
    label: 'CONSULTS TODAY',
    value: '34',
    badgeText: '+12%',
    badgeType: 'success-pill',
    subText: '6 AI Pre-screened',
    showSparkle: true,
  },
  {
    id: 'scans',
    label: 'SCANS PENDING',
    value: '18',
    badgeText: 'ACTION REQUIRED',
    badgeType: 'warning-pill',
    subText: '2.4m avg processing',
  },
  {
    id: 'revenue',
    label: "TODAY'S REVENUE",
    value: '$24,850',
    badgeText: '88%',
    badgeType: 'text-green',
    subText: 'High margin driver: Veneers',
    progress: 88,
  },
  {
    id: 'satisfaction',
    label: 'SATISFACTION',
    value: '4.98',
    valueSub: '/ 5.0',
    badgeText: '99.4% positive',
    badgeType: 'text-green-sm',
    subText: '4,500+ verified',
  },
];

export default function StatsGrid() {
  return (
    <div className="stats-grid-container">
      {statsData.map((stat) => (
        <div key={stat.id} className="stat-card">
          {/* Header Row: Label + Badge */}
          <div className="stat-card-header">
            <span className="stat-label">{stat.label}</span>
            {stat.badgeType === 'success-pill' && (
              <span className="stat-pill success">{stat.badgeText}</span>
            )}
            {stat.badgeType === 'warning-pill' && (
              <span className="stat-pill warning">{stat.badgeText}</span>
            )}
            {stat.badgeType === 'text-green' && (
              <span className="stat-value-badge green-bold">{stat.badgeText}</span>
            )}
            {stat.badgeType === 'text-green-sm' && (
              <span className="stat-value-badge green-medium">{stat.badgeText}</span>
            )}
          </div>

          {/* Body Row: Value + Progress / Subtext */}
          <div className="stat-card-body">
            <div className="stat-value-container">
              <span className="stat-main-value">{stat.value}</span>
              {stat.valueSub && <span className="stat-sub-value">{stat.valueSub}</span>}
            </div>

            {/* Optional Progress Bar for Revenue Card */}
            {stat.progress !== undefined && (
              <div className="stat-progress-bar">
                <div 
                  className="stat-progress-fill" 
                  style={{ width: `${stat.progress}%` }}
                />
              </div>
            )}

            {/* Bottom Subtext Row */}
            <div className="stat-subtext-container">
              {stat.showSparkle && (
                <Sparkles size={13} className="stat-sparkle-icon" />
              )}
              <span className="stat-subtext">{stat.subText}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}