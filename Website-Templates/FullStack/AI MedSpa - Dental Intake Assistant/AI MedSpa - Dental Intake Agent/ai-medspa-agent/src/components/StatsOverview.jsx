import React from 'react';
import { Users, Calendar, FileText, Star, TrendingUp } from 'lucide-react';

export default function StatsOverview() {
  const stats = [
    {
      id: 'active-queue',
      title: 'ACTIVE QUEUE',
      value: '14 Patients',
      subtitle: '4 High Priority Needs',
      icon: Users,
    },
    {
      id: 'intake-bookings',
      title: 'INTAKE BOOKINGS',
      value: '22 Completed',
      badge: '↑ 18%',
      subtitle: '88% Target met',
      icon: Calendar,
    },
    {
      id: 'insurance-checks',
      title: 'INSURANCE CHECKS',
      value: '12 Verified',
      subtitle: '2 Pending clearance',
      icon: FileText,
    },
    {
      id: 'satisfaction',
      title: 'SATISFACTION',
      value: '98.6%',
      subtitle: 'Based on post-intake AI audit',
      icon: Star,
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.id} className="stat-card">
            <div className="stat-card-header">
              <span className="stat-title">{stat.title}</span>
              <div className="stat-icon-wrapper">
                <Icon size={18} className="stat-icon" />
              </div>
            </div>

            <div className="stat-value">{stat.value}</div>

            <div className="stat-footer">
              {stat.badge && <span className="stat-badge">{stat.badge}</span>}
              <span className="stat-subtitle">{stat.subtitle}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}