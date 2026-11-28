import React from 'react'
import { Download } from 'lucide-react'


const logs = [
  { time: 'Sep 6, 2026 14:32:18', tenant: 'Rivera HVAC', channel: 'WhatsApp', channelStyle: 'badge-whatsapp', response: '0.42s', status: 'Completed', statusStyle: 'status-completed' },
  { time: 'Sep 6, 2026 14:31:05', tenant: 'Sunshine Plumbing', channel: 'Phone', channelStyle: 'badge-phone', response: '0.85s', status: 'Completed', statusStyle: 'status-completed' },
  { time: 'Sep 6, 2026 14:29:44', tenant: 'Peak Roofing Co.', channel: 'Google Ads', channelStyle: 'badge-google', response: '1.12s', status: 'In Progress', statusStyle: 'status-progress' },
  { time: 'Sep 6, 2026 14:28:12', tenant: 'Atlas Electrical', channel: 'Facebook', channelStyle: 'badge-facebook', response: '0.95s', status: 'Completed', statusStyle: 'status-completed' },
  { time: 'Sep 6, 2026 14:27:01', tenant: 'GreenLeaf Landscaping', channel: 'Google Ads', channelStyle: 'badge-google', response: '2.41s', status: 'Escalated', statusStyle: 'status-escalated' },
]

export default function AuditCallLogs() {
  return (
    <div className="dashboard-card">
      <div className="card-header flex-row justify-between items-center">
        <h3 className="card-title">Audit & Call Logs</h3>
        <button className="export-btn">
          Export Logs <Download size={13} />
        </button>
      </div>

      <table className="lex-table">
        <thead>
          <tr>
            <th>TIMESTAMP</th>
            <th>TENANT NAME</th>
            <th>LEAD CHANNEL</th>
            <th>RESPONSE TIME</th>
            <th>AI STATUS</th>
            <th className="text-right">ACTION</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((row, idx) => (
            <tr key={idx}>
              <td className="text-zinc-500 font-mono text-xs">{row.time}</td>
              <td className="font-semibold text-white">{row.tenant}</td>
              <td>
                <span className={`channel-pill ${row.channelStyle}`}>{row.channel}</span>
              </td>
              <td className="font-mono text-zinc-300">{row.response}</td>
              <td>
                <span className={`status-pill ${row.statusStyle}`}>{row.status}</span>
              </td>
              <td className="text-right">
                <button className="action-link">[View Audio Call Log]</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}