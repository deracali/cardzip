import React from 'react';
import { 
  Layers, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Play, 
  Pause, 
  RefreshCw, 
  Filter 
} from 'lucide-react';


const queueJobs = [
  { id: 'JOB-9482', store: 'LuxeApparel.co', task: 'Bulk SKU Sync', payload: '1,200 Variants', status: 'Processing', progress: 78, queueTime: '12s ago' },
  { id: 'JOB-9481', store: 'NordicDesign.store', task: 'Webhook Delivery', payload: 'Order Paid (#1092)', status: 'Queued', progress: 0, queueTime: '34s ago' },
  { id: 'JOB-9480', store: 'SoleStep-Footwear', task: 'Metafield Update', payload: '450 Products', status: 'Completed', progress: 100, queueTime: '2m ago' },
  { id: 'JOB-9479', store: 'OmniGear-Beauty', task: 'Inventory Adjust', payload: '89 SKUs', status: 'Failed', progress: 42, queueTime: '5m ago' },
  { id: 'JOB-9478', store: 'TheGearGroup', task: 'Bulk SKU Sync', payload: '3,400 Variants', status: 'Completed', progress: 100, queueTime: '8m ago' }
];

export default function ShopifyApiQueue() {
  return (
    <div className="queue-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Shopify API Queue</h1>
          <p className="page-subtitle">Monitor REST/GraphQL rate limits, worker distribution, and sync execution queues.</p>
        </div>
        <div className="header-actions">
          <button className="secondary-btn"><Pause size={14} /> Pause Queue</button>
          <button className="primary-btn"><RefreshCw size={14} /> Purge Queue</button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Active Active Jobs</span>
            <div className="kpi-icon-box"><Layers size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">1,420</span>
            <span className="kpi-badge active">Processing</span>
          </div>
          <span className="kpi-subtext">Across 142 connected stores</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Global Rate Limit Usage</span>
            <div className="kpi-icon-box"><Clock size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">68%</span>
            <span className="kpi-badge warning">272 / 400 pts</span>
          </div>
          <div className="rate-limit-bar">
            <div className="rate-limit-fill" style={{ width: '68%' }} />
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Completed Today</span>
            <div className="kpi-icon-box"><CheckCircle2 size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">184,000</span>
            <span className="kpi-badge positive">+12% vs avg</span>
          </div>
          <span className="kpi-subtext">Avg execution time: 1.4s</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Failed / Retrying</span>
            <div className="kpi-icon-box"><AlertTriangle size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">32</span>
            <span className="kpi-badge error">0.01% Error Rate</span>
          </div>
          <span className="kpi-subtext">Auto-retry active (3 attempts)</span>
        </div>
      </div>

      {/* Queue Breakdown & Workers Grid */}
      <div className="queue-main-grid">
        {/* Active Worker Status */}
        <div className="queue-card worker-card">
          <div className="card-header">
            <h3 className="card-title">Worker Thread Distribution</h3>
            <span className="worker-count">8 / 8 Active</span>
          </div>
          <div className="worker-list">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((worker) => (
              <div key={worker} className="worker-item">
                <div className="worker-info">
                  <span className="worker-name">Worker #{worker}</span>
                  <span className="worker-task">GraphQL Bulk Operations</span>
                </div>
                <div className="worker-status">
                  <span className="status-dot online" />
                  <span>Busy</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Rate Limit Metrics */}
        <div className="queue-card throttling-card">
          <div className="card-header">
            <h3 className="card-title">Throttling & Backoff Monitor</h3>
          </div>
          <div className="throttle-content">
            <div className="throttle-metric">
              <span>GraphQL Cost Throttling</span>
              <span className="status-ok">Normal (0 throttled/sec)</span>
            </div>
            <div className="throttle-metric">
              <span>REST Call Bucket Depletion</span>
              <span className="status-ok">32% Headroom</span>
            </div>
            <div className="throttle-metric">
              <span>Webhook Buffer Capacity</span>
              <span className="status-ok">98% Available</span>
            </div>
            <div className="throttle-chart-placeholder">
              <p className="placeholder-text">[ Realtime Rate Limit Bucket Stream Chart ]</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Queue Table */}
      <div className="queue-card table-card">
        <div className="card-header">
          <h3 className="card-title">Live Queue Execution Stream</h3>
          <div className="table-actions">
            <button className="filter-btn"><Filter size={14} /> Filter Queue</button>
          </div>
        </div>
        <table className="queue-table">
          <thead>
            <tr>
              <th>JOB ID</th>
              <th>STORE</th>
              <th>TASK TYPE</th>
              <th>PAYLOAD DETAILS</th>
              <th>PROGRESS</th>
              <th>QUEUED</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {queueJobs.map((job) => (
              <tr key={job.id}>
                <td className="mono-text">{job.id}</td>
                <td className="store-cell">{job.store}</td>
                <td><span className="task-pill">{job.task}</span></td>
                <td className="mono-text">{job.payload}</td>
                <td className="progress-cell">
                  <div className="table-progress-bar">
                    <div className="table-progress-fill" style={{ width: `${job.progress}%` }} />
                  </div>
                  <span className="mono-text">{job.progress}%</span>
                </td>
                <td className="time-cell">{job.queueTime}</td>
                <td>
                  <span className={`status-pill ${job.status.toLowerCase()}`}>
                    {job.status}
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