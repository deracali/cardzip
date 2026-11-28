import React from 'react';
import { 
  Server, 
  Database, 
  HardDrive, 
  ShieldCheck, 
  Activity, 
  RefreshCw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';


export default function VaultHealth() {
  const healthStats = [
    {
      title: 'Overall System Status',
      value: '99.98%',
      change: 'Healthy',
      subtext: 'Zero critical outages (30d)',
      icon: ShieldCheck,
      isHealthy: true
    },
    {
      title: 'Vector Index Performance',
      value: '12ms',
      change: 'P95 Latency',
      subtext: 'Optimal search performance',
      icon: Activity,
      isHealthy: true
    },
    {
      title: 'Active Vault Clusters',
      value: '12 / 12',
      change: 'Online',
      subtext: 'Multi-region replication active',
      icon: Server,
      isHealthy: true
    },
    {
      title: 'Storage Capacity',
      value: '1.42 TB',
      change: '58% Used',
      subtext: '2.5 TB Allocated limit',
      icon: HardDrive,
      isHealthy: true
    }
  ];

  const clusters = [
    { name: 'Pinecone-Primary (US-East)', type: 'Vector Database', status: 'Healthy', nodes: '8 Nodes', latency: '11ms', load: '42%' },
    { name: 'Weaviate-Cluster-02 (EU-West)', type: 'Vector Database', status: 'Healthy', nodes: '4 Nodes', latency: '14ms', load: '38%' },
    { name: 'PostgreSQL Primary (Read/Write)', type: 'Relational DB', status: 'Healthy', nodes: 'Primary / Standby', latency: '4ms', load: '61%' },
    { name: 'Redis Context Cache', type: 'In-Memory Cache', status: 'Healthy', nodes: '3 Replicas', latency: '1ms', load: '24%' },
  ];

  return (
    <div className="vh-container">
      {/* Top Metrics Row */}
      <div className="vh-grid vh-grid-4">
        {healthStats.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="vh-card">
              <div className="vh-card-header">
                <span className="vh-card-title">{item.title}</span>
                <div className="vh-icon-box">
                  <IconComponent size={16} className="vh-icon" />
                </div>
              </div>
              <div className="vh-card-body">
                <div className="vh-value-row">
                  <span className="vh-value">{item.value}</span>
                  <span className="vh-badge">{item.change}</span>
                </div>
                <span className="vh-subtext">{item.subtext}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Breakdown Grid */}
      <div className="vh-grid vh-grid-main">
        {/* Cluster Status Table */}
        <div className="vh-card">
          <div className="vh-card-title-row">
            <h3 className="vh-section-title">Infrastructure Cluster Status</h3>
            <button className="vh-refresh-btn">
              <RefreshCw size={12} />
              <span>Sync Status</span>
            </button>
          </div>
          <div className="vh-table-container">
            <table className="vh-table">
              <thead>
                <tr>
                  <th>Node / Service</th>
                  <th>Type</th>
                  <th>Nodes</th>
                  <th>Latency</th>
                  <th>Load</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {clusters.map((cluster, i) => (
                  <tr key={i}>
                    <td className="vh-bold">{cluster.name}</td>
                    <td className="vh-muted">{cluster.type}</td>
                    <td>{cluster.nodes}</td>
                    <td>{cluster.latency}</td>
                    <td>
                      <div className="vh-progress-wrapper">
                        <div className="vh-progress-bar">
                          <div 
                            className="vh-progress-fill" 
                            style={{ width: cluster.load }}
                          ></div>
                        </div>
                        <span className="vh-progress-text">{cluster.load}</span>
                      </div>
                    </td>
                    <td>
                      <span className="vh-status-tag healthy">
                        <CheckCircle2 size={12} />
                        {cluster.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Index Backup & Security Card */}
        <div className="vh-card">
          <h3 className="vh-section-title">Backup & Security Vault</h3>
          <div className="vh-info-box">
            <div className="vh-info-item">
              <span className="vh-info-label">Automated Backups</span>
              <span className="vh-info-val green-text">Active (Every 6 hrs)</span>
            </div>
            <div className="vh-info-item">
              <span className="vh-info-label">Last Snapshot</span>
              <span className="vh-info-val">32 mins ago (34.2 GB)</span>
            </div>
            <div className="vh-info-item">
              <span className="vh-info-label">Encryption Standard</span>
              <span className="vh-info-val">AES-256 At Rest & Transit</span>
            </div>
          </div>

          <div className="vh-maintenance-banner">
            <AlertCircle size={16} className="vh-alert-icon" />
            <div>
              <span className="vh-banner-title">Scheduled Index Optimization</span>
              <p className="vh-banner-desc">Next automated re-index scheduled for Sunday at 02:00 UTC.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}