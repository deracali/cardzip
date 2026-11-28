import React, { useState } from 'react'
import {
  ShieldAlert,
  Search,
  Filter,
  Download,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Info,
  XCircle,
  Eye,
  X,
  Terminal,
  UserCheck,
  Lock,
  Database,
  FileText,
} from 'lucide-react'


const initialAuditLogs = [
  {
    id: 'log-101',
    timestamp: '2026-09-19 21:28:14',
    actor: 'samuel@company.com',
    role: 'Knowledge Admin',
    action: 'VECTOR_INDEX_REBUILD',
    category: 'Vector Engine',
    severity: 'info',
    ipAddress: '197.210.64.12',
    details: 'Triggered full re-embedding cycle for Google Drive directory "Q3 Enablement".',
    metadata: {
      connector: 'Google Drive',
      filesProcessed: 22,
      durationMs: 4200,
      status: 'SUCCESS',
    },
  },
  {
    id: 'log-102',
    timestamp: '2026-09-19 20:14:02',
    actor: 'marcus.vance@company.com',
    role: 'HR Manager',
    action: 'ACCESS_POLICY_MODIFIED',
    category: 'Security & Access',
    severity: 'warning',
    ipAddress: '102.89.23.110',
    details: 'Modified visibility scope for "HR_Leave_Policy_2026.pdf" to allow Engineering access.',
    metadata: {
      documentId: 'doc-6',
      oldPolicy: ['HR'],
      newPolicy: ['HR', 'Engineering'],
      status: 'SUCCESS',
    },
  },
  {
    id: 'log-103',
    timestamp: '2026-09-19 18:45:50',
    actor: 'unknown_session',
    role: 'Guest / Unauthenticated',
    action: 'UNAUTHORIZED_QUERY_ATTEMPT',
    category: 'Authentication',
    severity: 'critical',
    ipAddress: '185.220.101.5',
    details: 'Failed API bearer authentication during vector search query endpoint request.',
    metadata: {
      endpoint: '/api/v1/vector/search',
      errorCode: '401_UNAUTHORIZED',
      attemptCount: 3,
      status: 'BLOCKED',
    },
  },
  {
    id: 'log-104',
    timestamp: '2026-09-19 16:10:11',
    actor: 'sarah.j@company.com',
    role: 'Sales Lead',
    action: 'CONNECTOR_CONNECTED',
    category: 'Integrations',
    severity: 'info',
    ipAddress: '102.89.45.88',
    details: 'Successfully connected Notion workspace "Sales Playbooks & SOPs".',
    metadata: {
      connectorId: 'notion',
      syncInterval: '15m',
      status: 'SUCCESS',
    },
  },
  {
    id: 'log-105',
    timestamp: '2026-09-19 14:02:30',
    actor: 'alex.rivera@company.com',
    role: 'Engineering Lead',
    action: 'KNOWLEDGE_GAP_RESOLVED',
    category: 'Knowledge Base',
    severity: 'info',
    ipAddress: '197.210.22.14',
    details: 'Marked gap alert "Where is the SOC2 pen-test report?" as resolved via document assignment.',
    metadata: {
      gapId: 'gap-302',
      assignedDoc: 'SOC2_Security_Compliance_Report.pdf',
      status: 'SUCCESS',
    },
  },
  {
    id: 'log-106',
    timestamp: '2026-09-19 11:18:44',
    actor: 'system_cron_job',
    role: 'System Service',
    action: 'CONNECTOR_SYNC_FAILED',
    category: 'Vector Engine',
    severity: 'warning',
    ipAddress: '127.0.0.1',
    details: 'Loom API OAuth token expired during scheduled transcript ingestion.',
    metadata: {
      connector: 'Loom',
      errorCode: 'TOKEN_EXPIRED',
      status: 'FAILED',
    },
  },
]

export default function AuditLogs() {
  const [logs, setLogs] = useState(initialAuditLogs)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedSeverity, setSelectedSeverity] = useState('All')
  const [inspectLog, setInspectLog] = useState(null)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ipAddress.includes(searchQuery) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || log.category === selectedCategory
    const matchesSeverity = selectedSeverity === 'All' || log.severity === selectedSeverity
    return matchesSearch && matchesCategory && matchesSeverity
  })

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
    }, 800)
  }

  const handleExportCSV = () => {
    const csvHeader = 'Timestamp,Actor,Role,Action,Category,Severity,IP Address,Details\n'
    const csvRows = filteredLogs
      .map(
        (l) =>
          `"${l.timestamp}","${l.actor}","${l.role}","${l.action}","${l.category}","${l.severity}","${l.ipAddress}","${l.details}"`
      )
      .join('\n')

    const blob = new Blob([csvHeader + csvRows], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Audit_Logs_${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
  }

  return (
    <div className="audit-logs-page">
      {/* Top Header */}
      <div className="audit-page-header">
        <div>
          <h1 className="audit-title">Security & Audit Logs</h1>
          <p className="audit-subtitle">
            Real-time immutable telemetry recording system events, vector accesses, OAuth connector status, and RBAC policy modifications.
          </p>
        </div>

        <div className="header-actions">
          <button className="secondary-action-btn" onClick={handleRefresh}>
            <RefreshCw size={14} className={isRefreshing ? 'spinning' : ''} />
            <span>Refresh</span>
          </button>
          <button className="primary-action-btn" onClick={handleExportCSV}>
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <div className="audit-stats-grid">
        <div className="audit-stat-card">
          <div className="stat-icon-box stat-purple">
            <FileText size={18} />
          </div>
          <div>
            <div className="stat-value">{logs.length} Logged</div>
            <div className="stat-label">Total System Events</div>
          </div>
        </div>

        <div className="audit-stat-card">
          <div className="stat-icon-box stat-emerald">
            <UserCheck size={18} />
          </div>
          <div>
            <div className="stat-value">
              {logs.filter((l) => l.severity === 'info').length} Info
            </div>
            <div className="stat-label">Normal Operations</div>
          </div>
        </div>

        <div className="audit-stat-card">
          <div className="stat-icon-box stat-amber">
            <AlertTriangle size={18} />
          </div>
          <div>
            <div className="stat-value">
              {logs.filter((l) => l.severity === 'warning').length} Warnings
            </div>
            <div className="stat-label">Sync & Policy Alerts</div>
          </div>
        </div>

        <div className="audit-stat-card">
          <div className="stat-icon-box stat-red">
            <ShieldAlert size={18} />
          </div>
          <div>
            <div className="stat-value">
              {logs.filter((l) => l.severity === 'critical').length} Critical
            </div>
            <div className="stat-label">Security Alerts</div>
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="audit-controls-bar">
        <div className="left-controls">
          <div className="audit-search-box">
            <Search size={14} className="search-icon" />
            <input
              type="text"
              placeholder="Search by actor email, IP, action, or details..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-select-wrapper">
            <Filter size={14} className="filter-icon" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All Categories</option>
              <option value="Vector Engine">Vector Engine</option>
              <option value="Security & Access">Security & Access</option>
              <option value="Authentication">Authentication</option>
              <option value="Integrations">Integrations</option>
              <option value="Knowledge Base">Knowledge Base</option>
            </select>
          </div>

          <div className="filter-select-wrapper">
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All Severities</option>
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="audit-table-card">
        <table className="audit-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Severity</th>
              <th>Actor & Role</th>
              <th>Action</th>
              <th>Category</th>
              <th>IP Address</th>
              <th>Description</th>
              <th style={{ textAlign: 'right' }}>Inspect</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log.id}>
                <td className="timestamp-cell">{log.timestamp}</td>

                <td>
                  <span className={`severity-tag severity-${log.severity}`}>
                    {log.severity === 'info' && <Info size={12} />}
                    {log.severity === 'warning' && <AlertTriangle size={12} />}
                    {log.severity === 'critical' && <XCircle size={12} />}
                    {log.severity}
                  </span>
                </td>

                <td>
                  <div className="actor-cell">
                    <span className="actor-email">{log.actor}</span>
                    <span className="actor-role">{log.role}</span>
                  </div>
                </td>

                <td>
                  <span className="action-code">{log.action}</span>
                </td>

                <td>
                  <span className="category-pill">{log.category}</span>
                </td>

                <td>
                  <span className="ip-text">{log.ipAddress}</span>
                </td>

                <td className="details-cell">{log.details}</td>

                <td style={{ textAlign: 'right' }}>
                  <button
                    className="inspect-btn"
                    onClick={() => setInspectLog(log)}
                    title="View Full JSON Metadata"
                  >
                    <Eye size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredLogs.length === 0 && (
          <div className="empty-audit-state">
            <Search size={28} />
            <p>No audit events match your active filters.</p>
          </div>
        )}
      </div>

      {/* Inspector Modal */}
      {inspectLog && (
        <div className="modal-backdrop">
          <div className="audit-modal">
            <button className="modal-close-btn" onClick={() => setInspectLog(null)}>
              <X size={16} />
            </button>

            <div className="modal-header">
              <Terminal size={22} className="modal-terminal-icon" />
              <div>
                <h2>Audit Event Record #{inspectLog.id}</h2>
                <p>{inspectLog.timestamp} • {inspectLog.action}</p>
              </div>
            </div>

            <div className="modal-metadata-body">
              <div className="meta-row">
                <span className="meta-label">Actor:</span>
                <span className="meta-val">{inspectLog.actor} ({inspectLog.role})</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">IP Origin:</span>
                <span className="meta-val">{inspectLog.ipAddress}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Category:</span>
                <span className="meta-val">{inspectLog.category}</span>
              </div>

              <div className="json-box-header">
                <Database size={12} /> Payload Metadata (JSON)
              </div>
              <pre className="json-code-block">
                {JSON.stringify(inspectLog.metadata, null, 2)}
              </pre>
            </div>

            <div className="modal-footer">
              <button className="modal-close-action" onClick={() => setInspectLog(null)}>
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}