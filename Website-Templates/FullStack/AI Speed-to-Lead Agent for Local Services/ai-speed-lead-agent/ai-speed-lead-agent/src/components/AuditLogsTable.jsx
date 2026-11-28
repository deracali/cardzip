import React from 'react'
import { ListFilter, RefreshCw } from 'lucide-react'


const logs = [
  { timestamp: '2024-07-15 14:23:01', tenant: 'Ace Plumbing Co.', channel: 'WhatsApp', responseTime: '0.65s', responseColor: 'emerald', status: 'Completed', statusType: 'success' },
  { timestamp: '2024-07-15 14:21:44', tenant: 'Valley HVAC Pros', channel: 'Phone Call', responseTime: '1.24s', responseColor: 'amber', status: 'In Progress', statusType: 'warning' },
  { timestamp: '2024-07-15 14:18:12', tenant: 'QuickFix Electrical', channel: 'Google LSA', responseTime: '0.42s', responseColor: 'emerald', status: 'Completed', statusType: 'success' },
  { timestamp: '2024-07-15 14:12:05', tenant: 'Summit Roofing', channel: 'Facebook Lead Ad', responseTime: '1.65s', responseColor: 'amber', status: 'Escalated', statusType: 'danger' },
  { timestamp: '2024-07-15 14:05:30', tenant: 'CleanPro Services', channel: 'WhatsApp', responseTime: '0.51s', responseColor: 'emerald', status: 'Completed', statusType: 'success' },
  { timestamp: '2024-07-15 13:58:19', tenant: 'Ace Plumbing Co.', channel: 'Phone Call', responseTime: '1.10s', responseColor: 'amber', status: 'Completed', statusType: 'success' },
  { timestamp: '2024-07-15 13:55:00', tenant: 'Valley HVAC Pros', channel: 'Google LSA', responseTime: '0.38s', responseColor: 'emerald', status: 'Completed', statusType: 'success' },
  { timestamp: '2024-07-15 13:49:12', tenant: 'QuickFix Electrical', channel: 'Facebook Lead Ad', responseTime: '0.72s', responseColor: 'emerald', status: 'Completed', statusType: 'success' },
]

export default function AuditLogsTable() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <div className="title-with-icon">
          <ListFilter size={16} className="text-zinc-400" />
          <h3 className="card-title">Audit & Call Logs</h3>
        </div>
        <div className="header-meta">
          <span className="text-subtle text-xs">Showing last 8 real-time lead dispatches</span>
          <RefreshCw size={13} className="text-zinc-400 cursor-pointer" />
        </div>
      </div>

      <table className="custom-table">
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>Tenant Name</th>
            <th>Lead Channel</th>
            <th>Response Time</th>
            <th>AI Status</th>
            <th className="text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, idx) => (
            <tr key={idx}>
              <td className="text-subtle font-mono text-xs">{log.timestamp}</td>
              <td className="font-semibold text-white">{log.tenant}</td>
              <td className="text-zinc-300">{log.channel}</td>
              <td>
                <span className={log.responseColor === 'emerald' ? 'text-emerald' : 'text-amber'}>
                  {log.responseTime}
                </span>
              </td>
              <td>
                <span className={`status-pill pill-${log.statusType}`}>
                  {log.status}
                </span>
              </td>
              <td className="text-right">
                <button className="text-link-btn">[View Audio Call Log]</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}