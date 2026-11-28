import React from 'react';
import { 
  TrendingUp, 
  Users, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight, 
  DollarSign,
  Repeat
} from 'lucide-react';


export default function SaaSMetrics() {
  const metrics = [
    {
      title: 'Monthly Recurring Revenue (MRR)',
      value: '$48,250',
      change: '+12.4%',
      isPositive: true,
      subtext: 'vs. $42,920 last month',
      icon: DollarSign,
    },
    {
      title: 'Annual Run Rate (ARR)',
      value: '$579,000',
      change: '+15.1%',
      isPositive: true,
      subtext: 'Paced for $600K EOY',
      icon: TrendingUp,
    },
    {
      title: 'Active Subscribers',
      value: '1,420',
      change: '+8.2%',
      isPositive: true,
      subtext: '112 new this month',
      icon: Users,
    },
    {
      title: 'Average Revenue Per User (ARPU)',
      value: '$34.00',
      change: '-1.5%',
      isPositive: false,
      subtext: 'vs. $34.50 last month',
      icon: CreditCard,
    },
    {
      title: 'Customer Churn Rate',
      value: '2.1%',
      change: '-0.4%',
      isPositive: true, // Lower churn is positive
      subtext: 'Industry benchmark: 3.5%',
      icon: Repeat,
    },
    {
      title: 'Customer Lifetime Value (LTV)',
      value: '$1,620',
      change: '+5.3%',
      isPositive: true,
      subtext: 'LTV:CAC Ratio 4.2x',
      icon: ArrowUpRight,
    },
  ];

  const planBreakdown = [
    { name: 'Starter Plan', price: '$29/mo', subscribers: 650, mrr: '$18,850', color: '#06b6d4' },
    { name: 'Professional Plan', price: '$99/mo', subscribers: 210, mrr: '$20,790', color: '#3b82f6' },
    { name: 'Enterprise Plan', price: '$499/mo', subscribers: 17, mrr: '$8,483', color: '#8b5cf6' },
  ];

  return (
    <div className="sm-container">
      {/* Top Metrics Grid */}
      <div className="sm-grid sm-grid-3">
        {metrics.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="sm-card">
              <div className="sm-card-header">
                <span className="sm-card-title">{item.title}</span>
                <div className="sm-icon-box">
                  <IconComponent size={16} className="sm-icon" />
                </div>
              </div>
              <div className="sm-card-body">
                <div className="sm-value-row">
                  <span className="sm-value">{item.value}</span>
                  <span className={`sm-badge ${item.isPositive ? 'positive' : 'negative'}`}>
                    {item.isPositive ? (
                      <ArrowUpRight size={12} />
                    ) : (
                      <ArrowDownRight size={12} />
                    )}
                    {item.change}
                  </span>
                </div>
                <span className="sm-subtext">{item.subtext}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Breakdown Section */}
      <div className="sm-grid sm-grid-2">
        {/* Tier Breakdown Table */}
        <div className="sm-card">
          <h3 className="sm-section-title">Subscription Tier Distribution</h3>
          <div className="sm-table-container">
            <table className="sm-table">
              <thead>
                <tr>
                  <th>Plan Tier</th>
                  <th>Pricing</th>
                  <th>Active Users</th>
                  <th>Total MRR</th>
                </tr>
              </thead>
              <tbody>
                {planBreakdown.map((plan, i) => (
                  <tr key={i}>
                    <td>
                      <div className="sm-plan-cell">
                        <span className="sm-dot" style={{ backgroundColor: plan.color }}></span>
                        <span>{plan.name}</span>
                      </div>
                    </td>
                    <td className="sm-muted">{plan.price}</td>
                    <td>{plan.subscribers}</td>
                    <td className="sm-bold">{plan.mrr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Growth Target Progress */}
        <div className="sm-card">
          <h3 className="sm-section-title">Quarterly Revenue Goal</h3>
          <div className="sm-goal-content">
            <div className="sm-goal-header">
              <span>Q3 MRR Target ($50,000)</span>
              <span className="sm-cyan-text">96.5%</span>
            </div>
            <div className="sm-progress-bar-bg">
              <div className="sm-progress-bar-fill" style={{ width: '96.5%' }}></div>
            </div>
            <div className="sm-goal-stats">
              <div>
                <span className="sm-goal-label">Current MRR</span>
                <span className="sm-goal-val">$48,250</span>
              </div>
              <div>
                <span className="sm-goal-label">Remaining Gap</span>
                <span className="sm-goal-val">$1,750</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}