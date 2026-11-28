import React, { useState } from 'react'
import {
  Users,
  Layers,
  Zap,
  Activity,
  Plus,
  Download,
  RefreshCw,
  Search,
  Filter
} from 'lucide-react'
import TenantUsageQueue from '../components/TenantUsageQueue'


export default function TenantManagementPage() {
  const [selectedTab, setSelectedTab] = useState('all')

  return (
    <div className="dashboard-page tenant-page">
      {/* Top Header */}
      <header className="page-header">
        <div className="header-left">
          <h1 className="page-title">Tenant Management</h1>
          <p className="page-subtitle">
            Monitor workspace activity, active resource usage, and real-time processing queues.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <RefreshCw size={14} />
            <span>Sync Stats</span>
          </button>
          <button className="btn-secondary">
            <Download size={14} />
            <span>Export CSV</span>
          </button>
          <button className="btn-primary">
            <Plus size={14} />
            <span>Add Tenant</span>
          </button>
        </div>
      </header>

      {/* Overview Metric Cards */}
      <section className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Total Active Tenants</span>
            <div className="icon-wrapper icon-amber">
              <Users size={16} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-value">142</span>
            <span className="metric-badge badge-positive">+12 this month</span>
          </div>
          <p className="metric-footer">98% enterprise tier plans</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Active Workspaces</span>
            <div className="icon-wrapper icon-blue">
              <Layers size={16} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-value">312</span>
            <span className="metric-badge badge-neutral">Stable</span>
          </div>
          <p className="metric-footer">Across 4 primary cloud regions</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Token Burn Rate</span>
            <div className="icon-wrapper icon-amber">
              <Zap size={16} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-value">42.8M</span>
            <span className="metric-badge badge-positive">+18.5%</span>
          </div>
          <p className="metric-footer">Tokens consumed last 24h</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Queue Success Rate</span>
            <div className="icon-wrapper icon-green">
              <Activity size={16} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-value">99.4%</span>
            <span className="metric-badge badge-positive">+0.2%</span>
          </div>
          <p className="metric-footer">6 failed jobs in last 1,000</p>
        </div>
      </section>

      {/* Filter Navigation Tabs */}
      <div className="tab-navigation-bar">
        <div className="tab-buttons">
          <button
            className={`tab-btn ${selectedTab === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedTab('all')}
          >
            All Workspaces <span className="tab-count">312</span>
          </button>
          <button
            className={`tab-btn ${selectedTab === 'processing' ? 'active' : ''}`}
            onClick={() => setSelectedTab('processing')}
          >
            Processing Jobs <span className="tab-count count-amber">2</span>
          </button>
          <button
            className={`tab-btn ${selectedTab === 'failed' ? 'active' : ''}`}
            onClick={() => setSelectedTab('failed')}
          >
            Failed Queue <span className="tab-count count-red">1</span>
          </button>
          <button
            className={`tab-btn ${selectedTab === 'limits' ? 'active' : ''}`}
            onClick={() => setSelectedTab('limits')}
          >
            Quota Alerts
          </button>
        </div>
      </div>

      {/* Embedded Main Queue Component */}
      <section className="page-content-block">
        <TenantUsageQueue />
      </section>
    </div>
  )
}