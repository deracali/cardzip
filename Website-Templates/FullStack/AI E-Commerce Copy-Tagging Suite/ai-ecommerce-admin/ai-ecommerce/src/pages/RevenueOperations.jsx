import React from 'react';
import { 
  TrendingUp, 
  Users, 
  CreditCard, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download 
} from 'lucide-react';



export default function RevenueOperations() {
  return (
    <div className="revenue-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Revenue Operations</h1>
          <p className="page-subtitle">Track recurring revenue, subscription retention, and transaction performance.</p>
        </div>
        <div className="header-actions">
          <select className="date-picker-select">
            <option>Last 30 Days</option>
            <option>This Quarter</option>
            <option>Year to Date (YTD)</option>
          </select>
          <button className="export-btn">
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Monthly Recurring Revenue</span>
            <div className="kpi-icon-box"><TrendingUp size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">$38,400</span>
            <span className="kpi-badge positive"><ArrowUpRight size={12} /> +18% YoY</span>
          </div>
          <span className="kpi-subtext">+$5,800 vs last month</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Annual Run Rate (ARR)</span>
            <div className="kpi-icon-box"><CreditCard size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">$460,800</span>
            <span className="kpi-badge positive"><ArrowUpRight size={12} /> +14%</span>
          </div>
          <span className="kpi-subtext">Projected based on current MRR</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Active Subscriptions</span>
            <div className="kpi-icon-box"><Users size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">142</span>
            <span className="kpi-badge positive"><ArrowUpRight size={12} /> +8 New</span>
          </div>
          <span className="kpi-subtext">134 Enterprise, 8 Pro</span>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Revenue Churn Rate</span>
            <div className="kpi-icon-box"><AlertCircle size={16} className="kpi-icon" /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">0.9%</span>
            <span className="kpi-badge negative"><ArrowDownRight size={12} /> -0.3%</span>
          </div>
          <span className="kpi-subtext">Industry leading benchmark</span>
        </div>
      </div>

      {/* Main Grid Split */}
      <div className="revenue-main-grid">
        {/* Left: MRR Breakdown Chart Wrapper */}
        <div className="revenue-card chart-container-card">
          <div className="card-header">
            <div>
              <h3 className="card-title">MRR Growth & Cohorts</h3>
              <p className="card-subtitle">New, expansion, and churned recurring revenue breakdown</p>
            </div>
            <div className="chart-legend">
              <span className="legend-item"><span className="dot new-mrr" /> New MRR</span>
              <span className="legend-item"><span className="dot expansion-mrr" /> Expansion</span>
              <span className="legend-item"><span className="dot churn-mrr" /> Churn</span>
            </div>
          </div>
          <div className="chart-placeholder">
            {/* SVG or Recharts Line/Bar Chart Area */}
            <p className="placeholder-text">[ Insert MRR Cohort Chart Component Here ]</p>
          </div>
        </div>

        {/* Right: Plan Performance Breakdown */}
        <div className="revenue-card plan-breakdown-card">
          <div className="card-header">
            <h3 className="card-title">Revenue by Plan Tier</h3>
          </div>
          <div className="plan-list">
            <div className="plan-item">
              <div className="plan-info">
                <span className="plan-name">Enterprise Plan</span>
                <span className="plan-details">98 accounts • $299/mo</span>
              </div>
              <span className="plan-mrr">$29,302/mo</span>
            </div>
            <div className="plan-item">
              <div className="plan-info">
                <span className="plan-name">Pro Growth Plan</span>
                <span className="plan-details">38 accounts • $149/mo</span>
              </div>
              <span className="plan-mrr">$5,662/mo</span>
            </div>
            <div className="plan-item">
              <div className="plan-info">
                <span className="plan-name">Starter Tier</span>
                <span className="plan-details">6 accounts • $49/mo</span>
              </div>
              <span className="plan-mrr">$294/mo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Table: Recent Transactions / Invoices */}
      <div className="revenue-card table-card">
        <div className="card-header">
          <h3 className="card-title">Recent Invoices & Transactions</h3>
        </div>
        <table className="revenue-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Plan</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>LuxeApparel.co</td>
              <td><span className="badge enterprise">Enterprise</span></td>
              <td>$299.00</td>
              <td><span className="status-pill paid">Paid</span></td>
              <td>Sep 06, 2026</td>
            </tr>
            <tr>
              <td>NordicDesign.store</td>
              <td><span className="badge pro">Pro</span></td>
              <td>$149.00</td>
              <td><span className="status-pill paid">Paid</span></td>
              <td>Sep 05, 2026</td>
            </tr>
            <tr>
              <td>SoleStep-Footwear</td>
              <td><span className="badge enterprise">Enterprise</span></td>
              <td>$299.00</td>
              <td><span className="status-pill pending">Pending</span></td>
              <td>Sep 05, 2026</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}