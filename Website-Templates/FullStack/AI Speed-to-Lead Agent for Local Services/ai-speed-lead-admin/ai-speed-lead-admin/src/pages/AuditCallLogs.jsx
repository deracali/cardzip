import React, { useState } from 'react'
import {
  Search,
  Filter,
  Phone,
  MessageSquare,
  Globe,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Eye,
} from 'lucide-react'


const logData = [
  {
    id: 'LOG-8821',
    tenant: 'Rivera HVAC Services',
    channel: 'voice',
    direction: 'Inbound',
    duration: '2m 14s',
    status: 'completed',
    latency: '0.78s',
    timestamp: '2026-09-07 17:28:10',
  },
  {
    id: 'LOG-8820',
    tenant: 'Sunshine Plumbing',
    channel: 'whatsapp',
    direction: 'Outbound',
    duration: '0m 45s',
    status: 'completed',
    latency: '0.42s',
    timestamp: '2026-09-07 17:25:02',
  },
  {
    id: 'LOG-8819',
    tenant: 'Peak Roofing Co.',
    channel: 'web',
    direction: 'Inbound',
    duration: '1m 02s',
    status: 'completed',
    latency: '0.65s',
    timestamp: '2026-09-07 17:20:44',
  },
  {
    id: 'LOG-8818',
    tenant: 'Atlas Electrical',
    channel: 'voice',
    direction: 'Inbound',
    duration: '0m 08s',
    status: 'failed',
    latency: '2.10s',
    timestamp: '2026-09-07 17:15:30',
  },
  {
    id: 'LOG-8817',
    tenant: 'GreenLeaf Landscaping',
    channel: 'whatsapp',
    direction: 'Outbound',
    duration: '3m 50s',
    status: 'completed',
    latency: '0.51s',
    timestamp: '2026-09-07 17:11:18',
  },
]

export default function AuditCallLogs() {
  const [logs] = useState(logData)
  const [search, setSearch] = useState('')

  const filteredLogs = logs.filter(
    (log) =>
      log.tenant.toLowerCase().includes(search.toLowerCase()) ||
      log.id.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="logs-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Audit & Call Logs</h1>
          <p className="page-subtitle">
            Inspect real-time conversation sessions, call durations, and gateway latencies.
          </p>
        </div>
        <button className="btn-secondary">
          <Download size={14} /> Export CSV
        </button>
      </div>

      {/* Controls */}
      <div className="table-controls">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by log ID or tenant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-box">
          <Filter size={16} className="filter-icon" />
          <select defaultValue="all">
            <option value="all">All Channels</option>
            <option value="voice">Voice</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="web">Web Widget</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="logs-table">
          <thead>
            <tr>
              <th>LOG ID</th>
              <th>TENANT</th>
              <th>CHANNEL</th>
              <th>DIRECTION</th>
              <th>DURATION</th>
              <th>STATUS</th>
              <th>LATENCY</th>
              <th>TIMESTAMP</th>
              <th className="text-right">DETAILS</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log.id}>
                <td className="font-mono">{log.id}</td>
                <td className="font-semibold">{log.tenant}</td>
                <td>
                  <span className="channel-badge">
                    {log.channel === 'voice' && <Phone size={12} />}
                    {log.channel === 'whatsapp' && <MessageSquare size={12} />}
                    {log.channel === 'web' && <Globe size={12} />}
                    {log.channel}
                  </span>
                </td>
                <td>{log.direction}</td>
                <td>
                  <span className="flex-center">
                    <Clock size={12} className="text-muted mr-1" />
                    {log.duration}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${log.status}`}>
                    {log.status === 'completed' ? (
                      <CheckCircle2 size={12} />
                    ) : (
                      <XCircle size={12} />
                    )}
                    {log.status}
                  </span>
                </td>
                <td>
                  <span
                    className={
                      parseFloat(log.latency) > 1.5
                        ? 'text-warning'
                        : 'text-emerald'
                    }
                  >
                    {log.latency}
                  </span>
                </td>
                <td className="text-muted">{log.timestamp}</td>
                <td className="text-right">
                  <button className="icon-btn" title="View Payload & Transcript">
                    <Eye size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}