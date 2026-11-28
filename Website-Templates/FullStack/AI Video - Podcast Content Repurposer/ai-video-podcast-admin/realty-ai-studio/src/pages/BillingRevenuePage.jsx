import React from 'react'
import {
  CreditCard,
  Download,
  DollarSign,
  TrendingUp,
  Zap,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Check
} from 'lucide-react'


const invoices = [
  { id: 'INV-2026-08', date: 'Aug 1, 2026', amount: '$4,280.00', status: 'Paid', plan: 'Enterprise Tier' },
  { id: 'INV-2026-07', date: 'Jul 1, 2026', amount: '$3,910.50', status: 'Paid', plan: 'Enterprise Tier' },
  { id: 'INV-2026-06', date: 'Jun 1, 2026', amount: '$3,450.00', status: 'Paid', plan: 'Enterprise Tier' },
  { id: 'INV-2026-05', date: 'May 1, 2026', amount: '$2,890.00', status: 'Paid', plan: 'Pro Scale Tier' }
]

export default function BillingRevenuePage() {
  return (
    <div className="dashboard-page billing-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-left">
          <h1 className="page-title">Billing &amp; Usage Revenue</h1>
          <p className="page-subtitle">
            Manage corporate plan tiers, payment integrations, token overage rates, and invoices.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Download size={14} />
            <span>Usage Report (CSV)</span>
          </button>
          <button className="btn-primary">
            <CreditCard size={14} />
            <span>Update Payment Method</span>
          </button>
        </div>
      </header>

      {/* Revenue KPI Summary */}
      <section className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Current MTD Spend</span>
            <div className="icon-wrapper icon-amber">
              <DollarSign size={16} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-value">$4,812.40</span>
            <span className="metric-badge badge-positive">+12.4%</span>
          </div>
          <p className="metric-footer">Projected $5,400.00 by month-end</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Active Plan</span>
            <div className="icon-wrapper icon-blue">
              <Zap size={16} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-value">Enterprise</span>
            <span className="metric-badge badge-neutral">Auto-renews</span>
          </div>
          <p className="metric-footer">Custom limits · 50M token base</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Token Overage Rate</span>
            <div className="icon-wrapper icon-green">
              <TrendingUp size={16} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-value">$0.002</span>
            <span className="metric-badge badge-positive">Discounted</span>
          </div>
          <p className="metric-footer">Per 1,000 tokens over quota</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-label">Next Billing Date</span>
            <div className="icon-wrapper icon-amber">
              <Clock size={16} />
            </div>
          </div>
          <div className="metric-body">
            <span className="metric-value">Oct 1, 2026</span>
            <span className="metric-badge badge-neutral">18 days left</span>
          </div>
          <p className="metric-footer">Automatic charge to Stripe (**** 4242)</p>
        </div>
      </section>

      {/* Usage Progress & Current Plan Details */}
      <div className="billing-grid">
        <div className="billing-card">
          <div className="card-block-header">
            <h3 className="card-block-title">Monthly Quota Consumption</h3>
            <span className="text-amber font-mono font-bold">38.4M / 50M Tokens</span>
          </div>
          <div className="quota-progress-bg">
            <div className="quota-progress-fill" style={{ width: '76.8%' }}></div>
          </div>
          <div className="quota-legend">
            <span>76.8% consumed</span>
            <span className="text-muted">11.6M tokens remaining in standard tier</span>
          </div>
        </div>

        <div className="billing-card payment-method-card">
          <div className="card-block-header">
            <h3 className="card-block-title">Default Payment Method</h3>
            <span className="badge-green"><Check size={10} /> Active</span>
          </div>
          <div className="card-details">
            <CreditCard size={24} className="text-amber" />
            <div>
              <p className="card-number font-mono">Visa ending in 4242</p>
              <p className="card-exp">Expires 12/2028 · Primary billing card</p>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice History Table */}
      <section className="billing-card margin-top-16">
        <div className="card-block-header">
          <div>
            <h3 className="card-block-title">Invoice &amp; Billing History</h3>
            <p className="section-card-subtitle">Download official monthly tax invoices and transaction records</p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="queue-table">
            <thead>
              <tr>
                <th>INVOICE NUMBER</th>
                <th>BILLING DATE</th>
                <th>TIER / DESCRIPTION</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
                <th className="text-right">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="font-mono text-amber">{inv.id}</td>
                  <td>{inv.date}</td>
                  <td>{inv.plan}</td>
                  <td className="font-bold text-white">{inv.amount}</td>
                  <td>
                    <span className="status-badge status-completed">
                      <span className="dot dot-completed"></span> {inv.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <button className="action-btn" aria-label="Download Invoice">
                      <Download size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}