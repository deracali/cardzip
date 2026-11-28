import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Search, 
  Filter, 
  Download, 
  Terminal, 
  UserCheck, 
  KeyRound, 
  Database, 
  Clock,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';


export default function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const logStats = [
    { title: 'Total Events (24h)', value: '14,280', badge: 'Normal', icon: Terminal },
    { title: 'Security Alerts', value: '2', badge: 'Low Risk', icon: ShieldAlert },
    { title: 'API Auth Requests', value: '8,920', badge: '99.9% Success', icon: KeyRound },
    { title: 'Database Access Events', value: '5,358', badge: 'Verified', icon: Database }
  ];

  const logs = [
    {
      id: 'LOG-9402',
      timestamp: '2026-09-05 10:28:14',
      actor: 'sarah.chen@lexvault.ai',
      role: 'Platform Admin',
      action: 'API_KEY_ROTATION',
      resource: 'VectorDB Primary Cluster',
      ip: '192.168.1.104',
      status: 'Success'
    },
    {
      id: 'LOG-9401',
      timestamp: '2026-09-05 10:15:02',
      actor: 'system-agent-01',
      role: 'Service Account',
      action: 'DOCUMENT_INDEX_SYNC',
      resource: 'Vault Cluster EU-West',
      ip: '10.0.4.12',
      status: 'Success'
    },
    {
      id: 'LOG-9400',
      timestamp: '2026-09-05 09:44:21',
      actor: 'm.morrison@morrisonlaw.com',
      role: 'Enterprise User',
      action: 'BULK_DOC_EXPORT',
      resource: 'Case File #4829',
      ip: '172.56.21.89',
      status: 'Success'
    },
    {
      id: 'LOG-9399',
      timestamp: '2026-09-05 09:12:00',
      actor: 'unknown_ip',
      role: 'Unauthenticated',
      action: 'AUTH_FAILURE',
      resource: '/api/v1/vault/keys',
      ip: '185.220.101.5',
      status: 'Warning'
    },
    {
      id: 'LOG-9398',
      timestamp: '2026-09-05 08:30:45',
      actor: 'sarah.chen@lexvault.ai',
      role: 'Platform Admin',
      action: 'SEAT_ALLOCATION_CHANGE',
      resource: 'Apex Legal Group',
      ip: '192.168.1.104',
      status: 'Success'
    }
  ];

  return (
    <div className="al-container">
      {/* Top Stats Cards */}
      <div className="al-grid al-grid-4">
        {logStats.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="al-card">
              <div className="al-card-header">
                <span className="al-card-title">{item.title}</span>
                <div className="al-icon-box">
                  <IconComponent size={16} className="al-icon" />
                </div>
              </div>
              <div className="al-card-body">
                <div className="al-value-row">
                  <span className="al-value">{item.value}</span>
                  <span className="al-badge">{item.badge}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Logs Table Container */}
      <div className="al-card">
        <div className="al-controls-row">
          <div className="al-search-box">
            <Search size={14} className="al-search-icon" />
            <input 
              type="text" 
              placeholder="Filter logs by actor, IP, or action..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="al-search-input"
            />
          </div>

          <div className="al-actions-group">
            <div className="al-filter-dropdown">
              <Filter size={12} />
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="al-select"
              >
                <option value="All">All Categories</option>
                <option value="Auth">Authentication</option>
                <option value="System">System Sync</option>
                <option value="Security">Security Alerts</option>
              </select>
            </div>

            <button className="al-btn-export">
              <Download size={12} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Audit Table */}
        <div className="al-table-container">
          <table className="al-table">
            <thead>
              <tr>
                <th>Event ID</th>
                <th>Timestamp (UTC)</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Resource Target</th>
                <th>IP Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, idx) => (
                <tr key={idx}>
                  <td className="al-code">{log.id}</td>
                  <td className="al-muted">
                    <div className="al-time-cell">
                      <Clock size={12} />
                      <span>{log.timestamp}</span>
                    </div>
                  </td>
                  <td>
                    <div className="al-actor-cell">
                      <span className="al-actor-name">{log.actor}</span>
                      <span className="al-actor-role">{log.role}</span>
                    </div>
                  </td>
                  <td className="al-action-tag">{log.action}</td>
                  <td className="al-muted">{log.resource}</td>
                  <td className="al-code">{log.ip}</td>
                  <td>
                    <span className={`al-status ${log.status.toLowerCase()}`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="al-pagination">
          <span className="al-pagination-info">Showing 1-5 of 14,280 system events</span>
          <div className="al-pagination-btns">
            <button className="al-page-btn" disabled><ChevronLeft size={14} /></button>
            <button className="al-page-btn active">1</button>
            <button className="al-page-btn">2</button>
            <button className="al-page-btn">3</button>
            <button className="al-page-btn"><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}