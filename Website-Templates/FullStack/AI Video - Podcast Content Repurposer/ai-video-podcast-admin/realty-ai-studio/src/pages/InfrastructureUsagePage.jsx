import React from 'react'
import {
  Cpu,
  Server,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Radio,
  Terminal
} from 'lucide-react'
import AIModelInfrastructure from '../components/AIModelInfrastructure'


export default function InfrastructureUsagePage() {
  return (
    <div className="dashboard-page infra-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-left">
          <div className="title-with-badge">
            <h1 className="page-title">Infrastructure &amp; Usage</h1>
            <span className="live-pill">
              <span className="live-dot"></span> LIVE TELEMETRY
            </span>
          </div>
          <p className="page-subtitle">
            Configure model routing rules, GPU node allocation, and monitor execution metrics.
          </p>
        </div>

        <div className="header-actions">
          <button className="btn-secondary">
            <Terminal size={14} />
            <span>Cluster Logs</span>
          </button>
          <button className="btn-primary">
            <Sliders size={14} />
            <span>Global Failover Rules</span>
          </button>
        </div>
      </header>

      {/* Cluster Overview Stats */}
      <section className="cluster-summary-bar">
        <div className="summary-item">
          <div className="item-icon icon-green">
            <CheckCircle2 size={18} />
          </div>
          <div className="item-text">
            <span className="item-title">System Status</span>
            <span className="item-value text-green">Operational (99.99%)</span>
          </div>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-item">
          <div className="item-icon icon-amber">
            <Cpu size={18} />
          </div>
          <div className="item-text">
            <span className="item-title">Active GPU Nodes</span>
            <span className="item-value">32 / 32 Online</span>
          </div>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-item">
          <div className="item-icon icon-blue">
            <Server size={18} />
          </div>
          <div className="item-text">
            <span className="item-title">Avg Cluster VRAM</span>
            <span className="item-value">74.2% Occupied</span>
          </div>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-item">
          <div className="item-icon icon-purple">
            <Zap size={18} />
          </div>
          <div className="item-text">
            <span className="item-title">Hourly Token Burn</span>
            <span className="item-value">1.42M / hr</span>
          </div>
        </div>
      </section>

      {/* Embedded Infrastructure Component */}
      <section className="infra-main-section">
        <AIModelInfrastructure />
      </section>

      {/* Hardware Node Breakdown */}
      <section className="nodes-overview-card">
        <div className="card-top-bar">
          <div>
            <h3 className="section-card-title">Active Compute Clusters &amp; Load Balancing</h3>
            <p className="section-card-subtitle">Detailed breakdown of active node pools and regional routing distribution</p>
          </div>
          <div className="node-stats-pill">
            <Radio size={12} className="pulse-icon" /> 4 Active Regions
          </div>
        </div>

        <div className="node-pools-grid">
          {/* Node Pool 1 */}
          <div className="node-pool-item">
            <div className="node-pool-header">
              <span className="node-pool-name">us-east-1 (N. Virginia)</span>
              <span className="node-pool-load">82% Load</span>
            </div>
            <div className="progress-bg">
              <div className="progress-fill fill-amber" style={{ width: '82%' }}></div>
            </div>
            <div className="node-pool-meta">
              <span>16 NVIDIA A100 (80GB)</span>
              <span>18ms avg ping</span>
            </div>
          </div>

          {/* Node Pool 2 */}
          <div className="node-pool-item">
            <div className="node-pool-header">
              <span className="node-pool-name">eu-west-1 (Ireland)</span>
              <span className="node-pool-load">54% Load</span>
            </div>
            <div className="progress-bg">
              <div className="progress-fill fill-green" style={{ width: '54%' }}></div>
            </div>
            <div className="node-pool-meta">
              <span>8 NVIDIA H100 (80GB)</span>
              <span>34ms avg ping</span>
            </div>
          </div>

          {/* Node Pool 3 */}
          <div className="node-pool-item">
            <div className="node-pool-header">
              <span className="node-pool-name">ap-southeast-1 (Singapore)</span>
              <span className="node-pool-load">38% Load</span>
            </div>
            <div className="progress-bg">
              <div className="progress-fill fill-green" style={{ width: '38%' }}></div>
            </div>
            <div className="node-pool-meta">
              <span>8 NVIDIA A100 (40GB)</span>
              <span>62ms avg ping</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}