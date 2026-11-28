import React, { useState } from 'react'
import {
  Cpu,
  Zap,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Terminal,
  Search,
  ExternalLink,
} from 'lucide-react'


// Dummy Telemetry Logs Data
const mockLogs = [
  {
    id: 'req_8f9a2b1',
    timestamp: '2026-09-04 17:24:12',
    model: 'gemini-3.5-flash',
    endpoint: '/v1/generate-listing',
    agent: 'Sarah Jenkins',
    latency: '1.2s',
    latencyValue: 1200,
    photosProcessed: 8,
    tokensUsed: 4250,
    cost: '$0.0034',
    status: '200 OK',
    type: 'success',
  },
  {
    id: 'req_7c8d1e2',
    timestamp: '2026-09-04 17:23:55',
    model: 'gemini-3.1-flash-lite',
    endpoint: '/v1/social-caption',
    agent: 'Marcus Vance',
    latency: '0.4s',
    latencyValue: 400,
    photosProcessed: 1,
    tokensUsed: 890,
    cost: '$0.0002',
    status: '200 OK',
    type: 'success',
  },
  {
    id: 'req_6b5a4c3',
    timestamp: '2026-09-04 17:22:40',
    model: 'gemini-3.5-flash',
    endpoint: '/v1/virtual-staging',
    agent: 'Elena Rostova',
    latency: '3.8s',
    latencyValue: 3800,
    photosProcessed: 12,
    tokensUsed: 12400,
    cost: '$0.0112',
    status: '429 Rate Limit',
    type: 'warning',
  },
  {
    id: 'req_5a4b3c2',
    timestamp: '2026-09-04 17:21:10',
    model: 'gemini-3.5-flash',
    endpoint: '/v1/generate-listing',
    agent: 'David Miller',
    latency: '1.1s',
    latencyValue: 1100,
    photosProcessed: 6,
    tokensUsed: 3100,
    cost: '$0.0025',
    status: '200 OK',
    type: 'success',
  },
  {
    id: 'req_4321fed',
    timestamp: '2026-09-04 17:19:02',
    model: 'gemini-3.1-flash-lite',
    endpoint: '/v1/social-caption',
    agent: 'Rachel Adams',
    latency: '0.0s',
    latencyValue: 0,
    photosProcessed: 0,
    tokensUsed: 0,
    cost: '$0.0000',
    status: '500 API Error',
    type: 'error',
  },
]

export default function AiModelLogs() {
  const [selectedModel, setSelectedModel] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [logs] = useState(mockLogs)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
    }, 600)
  }

  const filteredLogs = logs.filter((log) => {
    const matchesModel =
      selectedModel === 'all' || log.model === selectedModel
    const matchesSearch =
      log.agent.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.endpoint.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesModel && matchesSearch
  })

  return (
    <div className="telemetry-container space-y-6">
      {/* Top Section Header */}
      <div className="telemetry-header">
        <div>
          <div className="header-title-wrapper">
            <Cpu className="text-violet-400" size={24} />
            <h1 className="header-title">
              AI Model Telemetry & Request Logs
            </h1>
          </div>
          <p className="header-description">
            Real-time API performance, token consumption, and latency metrics for Gemini engines.
          </p>
        </div>

        <div className="header-actions">
          <div className="status-badge">
            <span className="status-pulse-dot"></span>
            Gemini Cluster Operational
          </div>
          <button onClick={handleRefresh} className="btn-refresh">
            <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </div>

      {/* Model Telemetry Quick Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <span>Avg API Latency</span>
            <Clock size={16} className="text-violet-400" />
          </div>
          <div className="stat-value">1.24s</div>
          <div className="stat-footer-text text-emerald-400">
            -80ms faster than yesterday
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <span>Success Rate (30d)</span>
            <CheckCircle2 size={16} className="text-emerald-400" />
          </div>
          <div className="stat-value">99.42%</div>
          <div className="stat-footer-text">
            0.58% rate limit / timeout errors
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <span>Tokens Consumed Today</span>
            <Zap size={16} className="text-amber-400" />
          </div>
          <div className="stat-value">1.48M</div>
          <div className="stat-footer-text text-zinc-400">
            ~820k <span className="text-violet-400">3.5-flash</span> / ~660k{' '}
            <span className="text-blue-400">3.1-lite</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <span>Avg Input Photos / Request</span>
            <Cpu size={16} className="text-emerald-400" />
          </div>
          <div className="stat-value">6.4 Photos</div>
          <div className="stat-footer-text text-emerald-400">
            +1.2 photos higher batch size
          </div>
        </div>
      </div>

      {/* Model Breakdown Split */}
      <div className="models-grid">
        {/* Model 1: gemini-3.5-flash */}
        <div className="model-card">
          <div className="model-card-header">
            <div>
              <div className="model-info">
                <span className="model-name text-violet-400">
                  gemini-3.5-flash
                </span>
                <span className="model-badge model-badge-violet">
                  HEAVY REASONING
                </span>
              </div>
              <p className="model-description">
                Used for multi-image staging, full listing generation, and vision analysis.
              </p>
            </div>
            <div className="model-cost-wrapper">
              <span className="model-cost-value">$14.20</span>
              <p className="model-cost-label">Est. Month Cost</p>
            </div>
          </div>
          <div className="model-stats-row">
            <div>
              <span className="stat-col-label">Avg Latency</span>
              <span className="stat-col-value">1.8s</span>
            </div>
            <div>
              <span className="stat-col-label">Requests</span>
              <span className="stat-col-value">3,420</span>
            </div>
            <div>
              <span className="stat-col-label">Error Rate</span>
              <span className="stat-col-value text-emerald-400">0.4%</span>
            </div>
          </div>
        </div>

        {/* Model 2: gemini-3.1-flash-lite */}
        <div className="model-card">
          <div className="model-card-header">
            <div>
              <div className="model-info">
                <span className="model-name text-blue-400">
                  gemini-3.1-flash-lite
                </span>
                <span className="model-badge model-badge-blue">
                  FAST & LOW COST
                </span>
              </div>
              <p className="model-description">
                Used for social studio posts, hashtag suggestions, and quick edits.
              </p>
            </div>
            <div className="model-cost-wrapper">
              <span className="model-cost-value">$4.22</span>
              <p className="model-cost-label">Est. Month Cost</p>
            </div>
          </div>
          <div className="model-stats-row">
            <div>
              <span className="stat-col-label">Avg Latency</span>
              <span className="stat-col-value">0.4s</span>
            </div>
            <div>
              <span className="stat-col-label">Requests</span>
              <span className="stat-col-value">8,910</span>
            </div>
            <div>
              <span className="stat-col-label">Error Rate</span>
              <span className="stat-col-value text-emerald-400">0.1%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal Request Log Window */}
      <div className="terminal-card">
        {/* Terminal Header Filter Toolbar */}
        <div className="terminal-header">
          <div className="terminal-title">
            <Terminal size={15} className="text-emerald-400" />
            <span>live_api_stream.log</span>
          </div>

          <div className="terminal-controls">
            {/* Model Filter Pills */}
            <div className="filter-pills-group">
              <button
                onClick={() => setSelectedModel('all')}
                className={`filter-pill ${selectedModel === 'all' ? 'active-all' : ''}`}
              >
                All Models
              </button>
              <button
                onClick={() => setSelectedModel('gemini-3.5-flash')}
                className={`filter-pill ${
                  selectedModel === 'gemini-3.5-flash' ? 'active-violet' : ''
                }`}
              >
                3.5-flash
              </button>
              <button
                onClick={() => setSelectedModel('gemini-3.1-flash-lite')}
                className={`filter-pill ${
                  selectedModel === 'gemini-3.1-flash-lite' ? 'active-blue' : ''
                }`}
              >
                3.1-lite
              </button>
            </div>

            {/* Search Input */}
            <div className="search-input-container">
              <Search size={14} className="search-icon" />
              <input
                type="text"
                placeholder="Filter agent, endpoint, request ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
        </div>

        {/* Dense Table Stream */}
        <div className="table-overflow-wrapper">
          <table className="telemetry-table">
            <thead>
              <tr>
                <th>Request ID / Time</th>
                <th>Model Engine</th>
                <th>Endpoint</th>
                <th>Agent</th>
                <th>Photos</th>
                <th>Tokens</th>
                <th>Latency</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => {
                const isSuccess = log.type === 'success'
                const isWarning = log.type === 'warning'
                const isError = log.type === 'error'

                return (
                  <tr key={log.id}>
                    <td>
                      <div className="log-id-primary">{log.id}</div>
                      <div className="log-timestamp-sub">{log.timestamp}</div>
                    </td>
                    <td>
                      <span
                        className={`model-tag-inline ${
                          log.model === 'gemini-3.5-flash'
                            ? 'model-badge-violet'
                            : 'model-badge-blue'
                        }`}
                      >
                        {log.model}
                      </span>
                    </td>
                    <td className="text-zinc-400">{log.endpoint}</td>
                    <td className="text-zinc-200">{log.agent}</td>
                    <td className="text-zinc-400">{log.photosProcessed} imgs</td>
                    <td>
                      <div>{log.tokensUsed.toLocaleString()} tok</div>
                      <div className="log-timestamp-sub">{log.cost}</div>
                    </td>
                    <td className="font-semibold">
                      <span
                        className={
                          log.latencyValue > 2500
                            ? 'text-amber-400'
                            : 'text-zinc-300'
                        }
                      >
                        {log.latency}
                      </span>
                    </td>
                    <td>
                      <div
                        className={`status-badge-pill ${
                          isSuccess
                            ? 'status-success'
                            : isWarning
                            ? 'status-warning'
                            : 'status-error'
                        }`}
                      >
                        {isSuccess && <CheckCircle2 size={12} />}
                        {isWarning && <AlertTriangle size={12} />}
                        {isError && <XCircle size={12} />}
                        {log.status}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Footer info bar */}
        <div className="terminal-footer">
          <span>Showing {filteredLogs.length} active request telemetry entries</span>
          <span className="external-link-action">
            View GCP Gemini Monitoring <ExternalLink size={11} />
          </span>
        </div>
      </div>
    </div>
  )
}