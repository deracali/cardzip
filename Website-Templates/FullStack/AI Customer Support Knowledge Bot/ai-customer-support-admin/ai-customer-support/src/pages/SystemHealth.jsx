import React from 'react'
import { CheckCircle2, Server, Cpu, HardDrive, ShieldCheck } from 'lucide-react'


const services = [
  { id: 1, name: 'Gemini AI Generation Engine', region: 'us-central1', latency: '120ms', status: 'Operational' },
  { id: 2, name: 'Core API Gateway', region: 'us-east1', latency: '42ms', status: 'Operational' },
  { id: 3, name: 'Stripe Billing Webhook Processing', region: 'us-east1', latency: '88ms', status: 'Operational' },
  { id: 4, name: 'Virtual Staging Image Storage (CDN)', region: 'global', latency: '18ms', status: 'Operational' },
  { id: 5, name: 'MLS Synchronization Queue', region: 'us-west2', latency: '310ms', status: 'Degraded' },
  { id: 6, name: 'PostgreSQL Primary Database', region: 'us-east1', latency: '12ms', status: 'Operational' },
]

const incidents = [
  {
    id: 1,
    title: 'MLS Queue High Latency',
    status: 'Maintenance',
    time: 'Today, 14:22 UTC',
    description: 'Scheduled maintenance and index rebuild underway for the primary MLS synchronization queue.',
  },
  {
    id: 2,
    title: 'Gemini 1.5 Pro Latency Spike',
    status: 'Resolved',
    time: 'Yesterday, 09:15 UTC',
    description: 'Upstream Provider bottleneck addressed. Latency metrics returned to nominal levels (<150ms).',
  },
  {
    id: 3,
    title: 'Database Failover Drill',
    status: 'Resolved',
    time: 'Sep 01, 2026',
    description: 'Automated disaster recovery drill executed successfully with zero data loss.',
  },
]

export default function SystemHealth() {
  return (
    <div className="system-health-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">System Health & Infrastructure</h1>
          <p className="page-subtitle">Real-time status monitoring, API latencies, and service logs.</p>
        </div>
      </div>

      {/* Global Status Banner */}
      <div className="status-banner">
        <div className="banner-icon-wrapper">
          <CheckCircle2 size={24} />
        </div>
        <div className="banner-details">
          <h3>All Core Systems Operational</h3>
          <p>Global response time is averaging 115ms across all AI generation clusters.</p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="health-metrics-grid">
        <div className="health-card">
          <span className="health-card-label">System Uptime (30d)</span>
          <span className="health-card-value">99.98%</span>
          <span className="health-card-subtext">+0.02% vs target</span>
        </div>
        <div className="health-card">
          <span className="health-card-label">Avg API Latency</span>
          <span className="health-card-value">115ms</span>
          <span className="health-card-subtext">Nominal range</span>
        </div>
        <div className="health-card">
          <span className="health-card-label">Database Load</span>
          <span className="health-card-value">18.4%</span>
          <span className="health-card-subtext">Healthy capacity</span>
        </div>
        <div className="health-card">
          <span className="health-card-label">Active Connections</span>
          <span className="health-card-value">4,120</span>
          <span className="health-card-subtext">Peak peak usage</span>
        </div>
      </div>

      {/* Services Table and Incident Feed Grid */}
      <div className="health-content-grid">
        {/* Services Status Table */}
        <div className="services-card">
          <div className="card-header-title">Service Infrastructure</div>
          <div className="services-list">
            {services.map((service) => (
              <div key={service.id} className="service-row">
                <div className="service-info">
                  <span className="service-name">{service.name}</span>
                  <span className="service-region">{service.region}</span>
                </div>
                <div className="service-meta">
                  <span className="service-latency">{service.latency}</span>
                  <span className={`status-badge ${service.status.toLowerCase()}`}>
                    <span className="dot"></span>
                    {service.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Incident History Timeline */}
        <div className="incidents-card">
          <div className="card-header-title" style={{ padding: 0, border: 'none' }}>
            Recent Incidents & Updates
          </div>
          <div className="incidents-list">
            {incidents.map((incident) => (
              <div key={incident.id} className="incident-item">
                <span className={`incident-node ${incident.status.toLowerCase()}`}></span>
                <div className="incident-details">
                  <span className="incident-title">{incident.title}</span>
                  <span className="incident-time">{incident.time}</span>
                  <p className="incident-desc">{incident.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}