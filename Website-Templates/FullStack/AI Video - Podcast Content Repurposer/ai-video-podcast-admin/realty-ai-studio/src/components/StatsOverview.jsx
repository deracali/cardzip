import React from 'react'
import {
  TrendingUp,
  Download,
  AlertTriangle,
  Wallet,
  Users,
  PieChart,
  Zap,
  Loader2,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react'


export default function StatsOverview() {
  return (
    <div className="system-overview-container">
      {/* Section Top Header & Action Controls */}
      <div className="overview-header">
        <div className="header-left">
          <div className="title-row">
            <h2>System Overview</h2>
            <span className="live-badge">
              <Zap size={11} className="zap-icon" /> LIVE
            </span>
          </div>
          <p className="subtitle">
            Saturday, Sep 12 · All regions nominal · 48 jobs in flight
          </p>
        </div>

        <div className="header-actions">
          <button className="export-btn">
            <Download size={14} />
            <span>Export Report</span>
          </button>
          <button className="incident-btn">
            <AlertTriangle size={14} />
            <span>Incident Mode</span>
          </button>
        </div>
      </div>

      {/* Grid of 4 System Metric Cards */}
      <div className="stats-grid">
        {/* Card 1: TOTAL MRR */}
        <div className="stat-card">
          <div className="card-top-row">
            <span className="card-label">
              <Wallet size={14} className="label-icon" /> TOTAL MRR
            </span>
            <span className="pill-badge badge-green">
              <TrendingUp size={12} /> +12% MoM
            </span>
          </div>

          <div className="stat-value-group">
            <h2 className="stat-number">$128.4K</h2>
            <span className="comparison-subtext">vs $114.6K last month</span>
          </div>

          {/* Mini Bar Chart Graphic */}
          <div className="mini-bar-chart">
            <div className="bar dim" style={{ height: '20%' }}></div>
            <div className="bar dim" style={{ height: '30%' }}></div>
            <div className="bar dim" style={{ height: '25%' }}></div>
            <div className="bar dim" style={{ height: '40%' }}></div>
            <div className="bar dim" style={{ height: '35%' }}></div>
            <div className="bar dim" style={{ height: '55%' }}></div>
            <div className="bar dim" style={{ height: '50%' }}></div>
            <div className="bar active" style={{ height: '80%' }}></div>
            <div className="bar active" style={{ height: '90%' }}></div>
            <div className="bar active" style={{ height: '100%' }}></div>
          </div>
        </div>

        {/* Card 2: TENANTS & QUEUE */}
        <div className="stat-card">
          <div className="card-top-row">
            <span className="card-label">
              <Users size={14} className="label-icon" /> TENANTS & QUEUE
            </span>
          </div>

          <div className="tenant-value-row">
            <h2 className="stat-number">1,240</h2>
            <span className="tenant-unit">active tenants</span>
          </div>

          {/* Embedded Concurrent Jobs Box */}
          <div className="jobs-inner-box">
            <div className="jobs-left">
              <div className="spinner-icon-wrapper">
                <Loader2 size={15} className="spinner-icon" />
              </div>
              <div className="jobs-text">
                <div className="jobs-title">48 concurrent jobs</div>
                <div className="jobs-subtext">12 queued · 3 priority</div>
              </div>
            </div>
            <ArrowUpRight size={16} className="arrow-icon" />
          </div>

          <div className="net-growth-subtext">
            <span className="green-text">+38 net new</span> this week
          </div>
        </div>

        {/* Card 3: API COST VS MARGIN (Highlighted Border) */}
        <div className="stat-card featured-card">
          <div className="card-top-row">
            <span className="card-label">
              <PieChart size={14} className="label-icon" /> API COST VS MARGIN
            </span>
          </div>

          <div className="margin-content-row">
            {/* Donut / Ring Progress Widget */}
            <div className="ring-container">
              <svg className="ring-svg" viewBox="0 0 36 36">
                <path
                  className="ring-bg"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="ring-stroke-orange"
                  strokeDasharray="64, 100"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="ring-stroke-green"
                  strokeDasharray="22, 100"
                  strokeDashoffset="-64"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="ring-text">
                <span className="ring-percentage">78%</span>
                <span className="ring-label">margin</span>
              </div>
            </div>

            {/* Legend & Breakdown Details */}
            <div className="margin-details">
              <div className="margin-total">$14.2K API spend</div>
              <div className="legend-item">
                <span className="dot dot-orange"></span>
                <span>Inference 84%</span>
              </div>
              <div className="legend-item">
                <span className="dot dot-green"></span>
                <span>Margin buffer 78%</span>
              </div>
            </div>
          </div>

          <div className="margin-footer-status">
            <ShieldCheck size={14} className="shield-icon" />
            <span>Under 22% cost ceiling — healthy</span>
          </div>
        </div>

        {/* Card 4: AVG. SPEED */}
        <div className="stat-card">
          <div className="card-top-row">
            <span className="card-label">
              <Zap size={14} className="label-icon" /> AVG. SPEED
            </span>
            <span className="per-clip-label">per clip</span>
          </div>

          <div className="speed-value-row">
            <h2 className="stat-number">42s</h2>
            <span className="pill-text green-text">-6s faster</span>
          </div>

          {/* Task Duration Progress Bars */}
          <div className="speed-metrics-list">
            <div className="metric-item">
              <div className="metric-info">
                <span>Transcribe</span>
                <span className="metric-time">11s</span>
              </div>
              <div className="metric-progress-bg">
                <div className="metric-progress-fill fill-blue" style={{ width: '26%' }}></div>
              </div>
            </div>

            <div className="metric-item">
              <div className="metric-info">
                <span>Generate + Stitch</span>
                <span className="metric-time">31s</span>
              </div>
              <div className="metric-progress-bg">
                <div className="metric-progress-fill fill-orange" style={{ width: '74%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}