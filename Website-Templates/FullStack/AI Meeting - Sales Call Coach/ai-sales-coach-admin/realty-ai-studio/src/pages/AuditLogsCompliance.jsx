import React, { useState } from 'react';

const initialLogs = [
  {
    id: 'LOG-8921',
    timestamp: '2026-09-11 21:45:12',
    actor: 'Marcus Chen',
    role: 'Workspace Admin',
    action: 'PROMPT_RULE_UPDATE',
    details: 'Modified Competitor Price Objection threshold to 0.85',
    ipAddress: '192.168.1.104',
    status: 'Success',
  },
  {
    id: 'LOG-8920',
    timestamp: '2026-09-11 20:12:05',
    actor: 'System Auto-Guardrail',
    role: 'Compliance Engine',
    action: 'PII_REDACTION_TRIGGERED',
    details: 'Redacted credit card details from transcript #99481',
    ipAddress: 'Internal System',
    status: 'Success',
  },
  {
    id: 'LOG-8919',
    timestamp: '2026-09-11 18:30:44',
    actor: 'Aisha Bello',
    role: 'Workspace Admin',
    action: 'USER_INVITE_SENT',
    details: 'Invited james.p@company.com with Standard Seat',
    ipAddress: '10.0.4.12',
    status: 'Success',
  },
  {
    id: 'LOG-8918',
    timestamp: '2026-09-11 16:05:22',
    actor: 'Sarah Jenkins',
    role: 'Sales Representative',
    action: 'WEBHOOK_FAILURE',
    details: 'HubSpot API rate limit exceeded during call sync',
    ipAddress: '34.201.88.19',
    status: 'Warning',
  },
  {
    id: 'LOG-8917',
    timestamp: '2026-09-11 14:22:00',
    actor: 'Marcus Chen',
    role: 'Workspace Admin',
    action: 'EXPORT_AUDIT_LOGS',
    details: 'Downloaded compliance PDF export for Q3 audit',
    ipAddress: '192.168.1.104',
    status: 'Success',
  },
];

export default function AuditLogsCompliance() {
  const [logs] = useState(initialLogs);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || log.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="compliance-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Audit Logs & Compliance</h1>
          <p className="page-subtitle">
            Immutable system trails, SOC2 security compliance logs, and PII redaction reports
          </p>
        </div>

        <button className="btn-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Export Compliance Log
        </button>
      </div>

      {/* Compliance Health Overview Grid */}
      <div className="compliance-grid">
        <div className="compliance-card">
          <div className="card-top">
            <span className="summary-label">SOC2 & GDPR STATUS</span>
            <span className="status-badge active">Compliant</span>
          </div>
          <div className="compliance-stat">
            <span className="stat-value">100%</span>
            <span className="stat-sub">Zero Active Policy Violations</span>
          </div>
        </div>

        <div className="compliance-card">
          <div className="card-top">
            <span className="summary-label">AUTO-REDACTED PII ITEMS</span>
            <span className="status-badge cyan">Real-time</span>
          </div>
          <div className="compliance-stat">
            <span className="stat-value">1,492</span>
            <span className="stat-sub">SSNs, Cards & Passwords masked</span>
          </div>
        </div>

        <div className="compliance-card">
          <div className="card-top">
            <span className="summary-label">RETENTION POLICY</span>
            <span className="status-badge amber">90 Days</span>
          </div>
          <div className="compliance-stat">
            <span className="stat-value">Encrypted</span>
            <span className="stat-sub">AES-256 Cloud Vault Storage</span>
          </div>
        </div>
      </div>

      {/* Toolbar Controls */}
      <div className="table-controls-card">
        <div className="search-input-wrapper">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-icon">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search audit trail by actor, action, or log details..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Statuses</option>
            <option value="Success">Success</option>
            <option value="Warning">Warning</option>
          </select>
        </div>
      </div>

      {/* Logs Table */}
      <div className="logs-table-container">
        <table className="logs-table">
          <thead>
            <tr>
              <th>LOG ID</th>
              <th>TIMESTAMP</th>
              <th>ACTOR</th>
              <th>ACTION EVENT</th>
              <th>DETAILS</th>
              <th>IP ADDRESS</th>
              <th className="text-right">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log.id}>
                <td className="font-mono text-cyan">{log.id}</td>
                <td className="text-muted font-mono">{log.timestamp}</td>
                <td>
                  <div className="actor-cell">
                    <span className="actor-name">{log.actor}</span>
                    <span className="actor-role">{log.role}</span>
                  </div>
                </td>
                <td>
                  <span className="action-tag">{log.action}</span>
                </td>
                <td className="text-muted">{log.details}</td>
                <td className="font-mono text-muted">{log.ipAddress}</td>
                <td className="text-right">
                  <span className={`status-pill ${log.status.toLowerCase()}`}>
                    <span className="dot"></span>
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}