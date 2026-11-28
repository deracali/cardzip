import React from 'react';
import { 
  Cpu, 
  Zap, 
  Coins, 
  Clock, 
  Database, 
  Activity,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';


export default function AiAndTokens() {
  const stats = [
    {
      title: 'Total Token Consumption',
      value: '14.2M',
      change: '+18.4%',
      subtext: 'Tokens consumed this cycle',
      icon: Coins,
    },
    {
      title: 'Avg Latency / Request',
      value: '240ms',
      change: '-12ms',
      subtext: 'Optimal responsiveness',
      icon: Clock,
    },
    {
      title: 'Active AI Models',
      value: '4 / 4',
      change: 'Operational',
      subtext: 'GPT-4o, Claude 3.5, Gemini 1.5',
      icon: Cpu,
    },
    {
      title: 'Context Cache Hit Rate',
      value: '88.4%',
      change: '+4.1%',
      subtext: 'Saved ~2.8M tokens',
      icon: Zap,
    },
  ];

  const modelUsage = [
    { name: 'GPT-4o (OpenAI)', usage: '6.8M tokens', cost: '$340.00', status: 'Optimal', load: 48 },
    { name: 'Claude 3.5 Sonnet (Anthropic)', usage: '4.2M tokens', cost: '$252.00', status: 'Optimal', load: 30 },
    { name: 'Gemini 1.5 Pro (Google)', usage: '2.1M tokens', cost: '$73.50', status: 'Optimal', load: 15 },
    { name: 'Text-Embedding-3-Large', usage: '1.1M tokens', cost: '$14.30', status: 'Degraded', load: 7 },
  ];

  return (
    <div className="ait-container">
      {/* Top Stats Row */}
      <div className="ait-grid ait-grid-4">
        {stats.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="ait-card">
              <div className="ait-card-header">
                <span className="ait-card-title">{item.title}</span>
                <div className="ait-icon-box">
                  <IconComponent size={16} className="ait-icon" />
                </div>
              </div>
              <div className="ait-card-body">
                <div className="ait-value-row">
                  <span className="ait-value">{item.value}</span>
                  <span className="ait-badge">{item.change}</span>
                </div>
                <span className="ait-subtext">{item.subtext}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Breakdown Section */}
      <div className="ait-grid ait-grid-main">
        {/* Model Breakdown Table */}
        <div className="ait-card">
          <h3 className="ait-section-title">Model Usage & Cost Distribution</h3>
          <div className="ait-table-container">
            <table className="ait-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Volume</th>
                  <th>Est. Cost</th>
                  <th>Share</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {modelUsage.map((model, i) => (
                  <tr key={i}>
                    <td className="ait-bold">{model.name}</td>
                    <td className="ait-muted">{model.usage}</td>
                    <td>{model.cost}</td>
                    <td>
                      <div className="ait-progress-wrapper">
                        <div className="ait-progress-bar">
                          <div 
                            className="ait-progress-fill" 
                            style={{ width: `${model.load}%` }}
                          ></div>
                        </div>
                        <span className="ait-progress-text">{model.load}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`ait-status-tag ${model.status === 'Optimal' ? 'healthy' : 'warning'}`}>
                        {model.status === 'Optimal' ? (
                          <CheckCircle2 size={12} />
                        ) : (
                          <AlertTriangle size={12} />
                        )}
                        {model.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Token Budget Gauge */}
        <div className="ait-card">
          <h3 className="ait-section-title">Monthly Token Allocation</h3>
          <div className="ait-gauge-box">
            <div className="ait-gauge-info">
              <span className="ait-gauge-val">14.2M</span>
              <span className="ait-gauge-max">/ 20M Limit</span>
            </div>
            <div className="ait-track-bg">
              <div className="ait-track-fill" style={{ width: '71%' }}></div>
            </div>
            <p className="ait-gauge-note">71% of total monthly quota consumed. 25 days remaining in billing cycle.</p>
          </div>
          
          <div className="ait-mini-stats">
            <div className="ait-mini-item">
              <span className="ait-mini-label">Prompt Tokens</span>
              <span className="ait-mini-val">9.4M</span>
            </div>
            <div className="ait-mini-item">
              <span className="ait-mini-label">Completion Tokens</span>
              <span className="ait-mini-val">4.8M</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}