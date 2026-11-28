import React, { useState } from 'react';

const initialIntegrations = [
  {
    id: 'zoom',
    name: 'Zoom Webhook',
    type: 'Video Conferencing',
    events: 'events/min 181',
    latency: '12ms',
    status: 'Active',
    icon: '🎥',
  },
  {
    id: 'hubspot',
    name: 'HubSpot CRM Sync',
    type: 'CRM Automation',
    events: '1,201 objects synced',
    latency: '38ms',
    status: 'Synced',
    icon: '🟠',
  },
  {
    id: 'salesforce',
    name: 'Salesforce API',
    type: 'CRM Integration',
    events: 'Idle',
    latency: '--',
    status: 'Idle',
    icon: '☁️',
  },
  {
    id: 'slack',
    name: 'Slack Alerts',
    type: 'Messaging',
    events: '34 alerts sent today',
    latency: '15ms',
    status: 'Active',
    icon: '💬',
  },
];

export default function IntegrationsWebhooks() {
  const [integrations] = useState(initialIntegrations);
  const [webhookUrl, setWebhookUrl] = useState('https://api.salespulse.ai/v1/webhooks/incoming/sec_9938a8');

  return (
    <div className="integrations-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Integrations & Webhooks</h1>
          <p className="page-subtitle">
            Manage real-time telemetry endpoints, CRM connectors, and event subscriptions
          </p>
        </div>
        <button className="btn-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Endpoint
        </button>
      </div>

      {/* Webhook Endpoint Banner */}
      <div className="endpoint-card">
        <div className="endpoint-info">
          <h3>INCOMING WEBHOOK TARGET</h3>
          <p>Receive real-time call audio chunks and transcription events</p>
        </div>
        <div className="endpoint-input-wrapper">
          <input type="text" readOnly value={webhookUrl} className="endpoint-input" />
          <button
            className="btn-secondary"
            onClick={() => navigator.clipboard.writeText(webhookUrl)}
          >
            Copy Endpoint
          </button>
        </div>
      </div>

      {/* Active Integrations Grid */}
      <div className="integrations-grid">
        {integrations.map((item) => (
          <div className="integration-card" key={item.id}>
            <div className="card-header">
              <div className="icon-box">{item.icon}</div>
              <span className={`status-pill ${item.status.toLowerCase()}`}>
                <span className="dot"></span>
                {item.status}
              </span>
            </div>

            <div className="card-body">
              <h3 className="integration-name">{item.name}</h3>
              <p className="integration-type">{item.type}</p>
            </div>

            <div className="card-footer">
              <span className="event-info">{item.events}</span>
              <span className="latency-info">{item.latency}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}