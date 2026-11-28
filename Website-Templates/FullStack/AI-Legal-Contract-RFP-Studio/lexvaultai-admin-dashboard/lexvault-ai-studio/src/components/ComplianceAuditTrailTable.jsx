import React, { useState } from 'react'
import { Search, Filter } from 'lucide-react'


const auditLogs = [
  {
    timestamp: '2024-08-15 14:32:07',
    tenant: 'Morrison & Partners',
    action: 'Contract Export',
    tag: 'AES-256',
    ip: '192.168.1.45',
    status: 'Compliant',
    statusType: 'compliant',
  },
  {
    timestamp: '2024-08-15 14:28:53',
    tenant: 'Apex Legal Group',
    action: 'RFP Batch Analysis',
    ip: '10.0.0.112',
    status: 'Compliant',
    statusType: 'compliant',
  },
  {
    timestamp: '2024-08-15 14:15:22',
    tenant: 'Redwood Corp',
    action: 'User Permission Change',
    ip: '172.16.0.89',
    status: 'Review Required',
    statusType: 'warning',
  },
  {
    timestamp: '2024-08-15 13:58:41',
    tenant: 'DataShield Inc',
    action: 'Vault Access - Restricted',
    ip: '192.168.2.201',
    status: 'Compliant',
    statusType: 'compliant',
  },
  {
    timestamp: '2024-08-15 13:42:19',
    tenant: 'Vertex Counsel',
    action: 'API Key Rotation',
    ip: '10.0.1.55',
    status: 'Compliant',
    statusType: 'compliant',
  },
  {
    timestamp: '2024-08-15 13:30:05',
    tenant: 'Morrison & Partners',
    action: 'Bulk Document Ingest',
    ip: '192.168.1.45',
    status: 'Pending Review',
    statusType: 'warning',
  },
]

export default function ComplianceAuditTrailTable() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="lex-table-card">
      {/* Header Controls */}
      <div className="lex-table-header">
        <h3 className="lex-table-title">Compliance Audit Trail</h3>

        <div className="lex-table-actions">
          {/* Search Bar */}
          <div className="lex-search-box">
            <Search size={14} className="lex-search-icon" />
            <input
              type="text"
              placeholder="Search tenants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="lex-search-input"
            />
          </div>

          {/* Filter Button */}
          <button className="lex-filter-btn">
            <span>All Statuses</span>
            <Filter size={12} />
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="lex-table-wrapper">
        <table className="lex-table">
          <thead>
            <tr>
              <th>TIMESTAMP</th>
              <th>TENANT NAME</th>
              <th>USER ACTION</th>
              <th>IP ADDRESS</th>
              <th>COMPLIANCE STATUS</th>
            </tr>
          </thead>
          <tbody>
            {auditLogs.map((log, index) => (
              <tr key={index}>
                <td className="lex-cell-timestamp">{log.timestamp}</td>
                <td className="lex-cell-tenant">{log.tenant}</td>
                <td className="lex-cell-action">
                  <span>{log.action}</span>
                  {log.tag && <span className="lex-action-tag">{log.tag}</span>}
                </td>
                <td className="lex-cell-ip">{log.ip}</td>
                <td className="lex-cell-status">
                  <span className={`lex-status-pill ${log.statusType}`}>
                    <span className="lex-status-dot"></span>
                    <span>{log.status}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}