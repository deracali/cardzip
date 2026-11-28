import React from 'react'
import { CheckCircle2 } from 'lucide-react'


const webhooks = [
  { name: 'Google Local Services Ads', uptime: '99.9%' },
  { name: 'Facebook Lead Ads', uptime: '99.8%' },
  { name: 'Website Forms Integration', uptime: '99.5%' },
]

export default function WebhookHealth() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">Webhook Ingestion Health</h3>
      </div>

      <div className="webhook-list">
        {webhooks.map((item, idx) => (
          <div key={idx} className="webhook-row">
            <div className="webhook-left">
              <span className="green-status-dot" />
              <span className="webhook-name">{item.name}</span>
            </div>
            <div className="webhook-right">
              <span className="uptime-text">{item.uptime} uptime</span>
              <CheckCircle2 size={16} className="text-emerald-500" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}