import React from 'react';

const webhooksData = [
  {
    id: 1,
    name: 'Zoom Webhook',
    meta: 'events/min 181',
    status: 'Active',
    latency: '12ms',
    type: 'active',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 7l-7 5 7 5V7z" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    id: 2,
    name: 'HubSpot CRM Sync',
    meta: '1,201 objects',
    status: 'Synced',
    latency: '38ms',
    type: 'synced',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Salesforce API',
    meta: 'bulk queue: 0',
    status: 'Idle',
    latency: '—',
    type: 'idle',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
];

export default function IntegrationWebhooks() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">Integration Webhooks</h3>
        <a href="#manage" className="manage-link">
          Manage <span>→</span>
        </a>
      </div>

      <div className="webhook-list">
        {webhooksData.map((item) => (
          <div key={item.id} className="webhook-item">
            <div className="webhook-left">
              <div className="icon-box">{item.icon}</div>
              <div className="webhook-info">
                <span className="webhook-name">{item.name}</span>
                <span className="webhook-meta">{item.meta}</span>
              </div>
            </div>

            <div className="webhook-right">
              <span className={`status-${item.type}`}>
                {item.type !== 'idle' && <span className="status-dot"></span>}
                {item.type === 'idle' && '○ '}
                {item.status}
              </span>
              <span className="latency-text">{item.latency}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}