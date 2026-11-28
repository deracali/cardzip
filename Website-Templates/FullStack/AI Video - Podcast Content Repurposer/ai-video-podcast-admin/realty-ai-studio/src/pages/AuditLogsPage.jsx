import React, { useState } from 'react'
import {
  ShieldCheck,
  Search,
  Filter,
  Download,
  Terminal,
  ChevronLeft,
  ChevronRight,
  User,
  AlertCircle,
  Key,
  Database
} from 'lucide-react'


const auditLogsData = [
  {
    id: 'LOG-8821',
    timestamp: '2026-09-12 16:04:12 UTC',
    actor: 'admin@loomly.com',
    action: 'routing_rules.update',
    target: 'Cluster us-east-1',
    severity: 'high',
    ip: '192.168.1.104'
  },
  {
    id: 'LOG-8820',
    timestamp: '2026-09-12 15:42:01 UTC',
    actor: 'api_key_system',
    action: 'model_fallback.triggered',
    target: 'Whisper L -> v2',
    severity: 'warn',
    ip: '10.0.4.12'
  },
  {
    id: 'LOG-8819',
    timestamp: '2026-09-12 15:12:44 UTC',
    actor: 'sarah@fitfuel.co',
    action: 'workspace.api_key.generate',
    target: 'FitFuel Production',
    severity: 'info',
    ip: '82.145.210.4'
  },
  {
    id: 'LOG-8818',
    timestamp: '2026-09-12 14:55:09 UTC',
    actor: 'dev@creatoros.io',
    action: 'job.canceled',
    target: 'Vlog_Dubai.mp4',
    severity: 'info',
    ip: '45.12.98.11'
  },
  {
    id: 'LOG-8817',
    timestamp: '2026-09-12 14:01:33 UTC',
    actor: 'system_guard',
    action: 'auth.failed_attempt',
    target: 'Admin Console',
    severity: 'danger',
    ip: '185.220.101.5'
  }
]

export default function AuditLogsPage() {
  const [selectedLog, setSelectedLog] = useState(auditLogsData[0])

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'danger':
        return <span className="log-badge badge-danger">CRITICAL</span>
      case 'high':
        return <span className="log-badge badge-warn">HIGH</span>
      case 'warn':
        return <span className="log-badge badge-amber">WARNING</span>
      default:
        return <span className="log-badge badge-info">INFO</span>
    }
  }

  return (
    <div className="dashboard-page audit-page">
      {/* Top Header */}
      <header className="page-header">
        <div className="header-left">
          <div className="title-with-badge">
            <h1 className="page-title">Audit Logs &amp; Compliance</h1>
            <span className="soc2-pill">
              <ShieldCheck size={12} /> SOC2 AUDITED
            </span>
          </div>
          <p className="page-subtitle">
            Immutable system operation logs, authentication history, and key configuration changes.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Download size={14} />
            <span>Export Audit Trail</span>
          </button>
        </div>
      </header>

      {/* Main Grid: Log Table & Inspector Drawer */}
      <div className="audit-layout">
        {/* Logs Table Card */}
        <div className="audit-card">
          <div className="audit-card-header">
            <div className="queue-search-wrapper">
              <Search size={14} className="search-icon" />
              <input
                type="text"
                placeholder="Search by actor, event, or target..."
                className="queue-search-input"
              />
            </div>
            <div className="filter-actions">
              <button className="queue-filter-btn">
                <Filter size={13} />
                <span>Severity: All</span>
              </button>
            </div>
          </div>

          <div className="table-responsive">
            <table className="audit-table">
              <thead>
                <tr>
                  <th>LOG ID</th>
                  <th>TIMESTAMP</th>
                  <th>ACTOR</th>
                  <th>EVENT ACTION</th>
                  <th>SEVERITY</th>
                  <th>IP ADDRESS</th>
                </tr>
              </thead>
              <tbody>
                {auditLogsData.map((log) => (
                  <tr
                    key={log.id}
                    className={selectedLog.id === log.id ? 'selected-row' : ''}
                    onClick={() => setSelectedLog(log)}
                  >
                    <td className="font-mono text-amber">{log.id}</td>
                    <td className="text-muted">{log.timestamp}</td>
                    <td className="text-white font-medium">{log.actor}</td>
                    <td className="font-mono">{log.action}</td>
                    <td>{getSeverityBadge(log.severity)}</td>
                    <td className="text-muted font-mono">{log.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="queue-card-footer">
            <span className="footer-info">Showing 5 of 1,240 recorded events</span>
            <div className="pagination">
              <button className="page-btn page-nav-btn">
                <ChevronLeft size={13} /> Prev
              </button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn page-nav-btn">
                Next <ChevronRight size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* JSON Inspector Sidebar Panel */}
        <div className="inspector-card">
          <div className="inspector-header">
            <div className="inspector-title">
              <Terminal size={14} className="text-amber" />
              <span>Event Payload Inspector</span>
            </div>
            <span className="font-mono text-amber">{selectedLog.id}</span>
          </div>

          <div className="payload-box">
            <pre className="json-render">
{JSON.stringify(
  {
    event_id: selectedLog.id,
    timestamp: selectedLog.timestamp,
    actor: {
      identity: selectedLog.actor,
      ip: selectedLog.ip,
      auth_type: 'Bearer API Token'
    },
    action: selectedLog.action,
    target: selectedLog.target,
    severity: selectedLog.severity,
    metadata: {
      environment: 'production',
      node_id: 'us-east-1a-node-04',
      latency_ms: 142
    }
  },
  null,
  2
)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}