import React, { useState } from 'react'
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Download,
  Search,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react'



// Dummy Transaction History Data
const mockTransactions = [
  {
    id: 'in_1P9x82y7z9',
    customer: 'Sarah Jenkins (Apex Realty)',
    email: 'sarah@apexrealty.com',
    amount: '$249.00',
    plan: 'Brokerage Plan',
    status: 'Succeeded',
    date: 'Sep 04, 2026',
    paymentMethod: 'Visa •••• 4242',
  },
  {
    id: 'in_1P9x71x6y8',
    customer: 'Marcus Vance',
    email: 'marcus@vancehomes.com',
    amount: '$89.00',
    plan: 'Pro Plan',
    status: 'Succeeded',
    date: 'Sep 04, 2026',
    paymentMethod: 'Mastercard •••• 8812',
  },
  {
    id: 'in_1P9x60w5x7',
    customer: 'Elena Rostova',
    email: 'elena@rostovagroup.com',
    amount: '$39.00',
    plan: 'Starter Plan',
    status: 'Failed',
    date: 'Sep 03, 2026',
    paymentMethod: 'Visa •••• 1092',
  },
  {
    id: 'in_1P9x50v4w6',
    customer: 'David Miller',
    email: 'david@millersells.com',
    amount: '$89.00',
    plan: 'Pro Plan',
    status: 'Succeeded',
    date: 'Sep 02, 2026',
    paymentMethod: 'Amex •••• 3001',
  },
  {
    id: 'in_1P9x40u3v5',
    customer: 'Rachel Adams',
    email: 'rachel@coastalproperties.com',
    amount: '$15.00',
    plan: 'Credit Top-Up',
    status: 'Succeeded',
    date: 'Sep 01, 2026',
    paymentMethod: 'Apple Pay',
  },
]

export default function RevenueStripe() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredTransactions = mockTransactions.filter((tx) => {
    const matchesSearch =
      tx.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus =
      statusFilter === 'all' || tx.status.toLowerCase() === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="revenue-stripe-page">
      {/* Top Header */}
      <div className="revenue-header">
        <div>
          <div className="header-title-group">
            <CreditCard className="header-icon" size={24} />
            <h1 className="header-title">Revenue & Stripe Billing</h1>
          </div>
          <p className="header-subtitle">
            Financial analytics, subscription tiers, payouts, and charge logs.
          </p>
        </div>

        <div className="header-actions">
          <div className="status-badge-sync">
            <ShieldCheck size={14} /> Stripe Sync Connected
          </div>
          <button className="btn-export">
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="revenue-metrics-grid">
        <div className="metric-card-stripe">
          <div className="metric-card-header">
            <span>Monthly Recurring Revenue</span>
            <DollarSign size={16} className="text-emerald" />
          </div>
          <div className="metric-card-val">$4,850.00</div>
          <div className="metric-card-sub positive">
            <ArrowUpRight size={12} /> +12.4% from last month
          </div>
        </div>

        <div className="metric-card-stripe">
          <div className="metric-card-header">
            <span>Annual Run Rate (ARR)</span>
            <TrendingUp size={16} className="text-violet" />
          </div>
          <div className="metric-card-val">$58,200.00</div>
          <div className="metric-card-sub">
            Based on current active subscriptions
          </div>
        </div>

        <div className="metric-card-stripe">
          <div className="metric-card-header">
            <span>Gross Profit Margin</span>
            <span className="text-emerald amount-bold">96.2%</span>
          </div>
          <div className="metric-card-val">$4,668.00</div>
          <div className="metric-card-sub">
            After $181.58 API & infra overhead
          </div>
        </div>

        <div className="metric-card-stripe">
          <div className="metric-card-header">
            <span>Active Billing Accounts</span>
            <CreditCard size={16} className="text-blue" />
          </div>
          <div className="metric-card-val">88 Paid</div>
          <div className="metric-card-sub">82 Agents / 6 Brokerages</div>
        </div>
      </div>

      {/* Subscription Breakdown Grid */}
      <div className="plans-grid">
        <div className="plan-card">
          <div className="plan-header">
            <span className="plan-name">Starter Plan ($39/mo)</span>
            <span className="plan-tag">34 Users</span>
          </div>
          <div className="plan-mrr">$1,326.00 / mo</div>
          <div className="progress-track">
            <div className="progress-fill-blue" style={{ width: '38%' }}></div>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-header">
            <span className="plan-name pro">Pro Plan ($89/mo)</span>
            <span className="plan-tag pro">23 Users</span>
          </div>
          <div className="plan-mrr">$2,047.00 / mo</div>
          <div className="progress-track">
            <div className="progress-fill-violet" style={{ width: '48%' }}></div>
          </div>
        </div>

        <div className="plan-card">
          <div className="plan-header">
            <span className="plan-name brokerage">Brokerage Plan ($249/mo)</span>
            <span className="plan-tag brokerage">6 Teams</span>
          </div>
          <div className="plan-mrr">$1,494.00 / mo</div>
          <div className="progress-track">
            <div className="progress-fill-emerald" style={{ width: '30%' }}></div>
          </div>
        </div>
      </div>

      {/* Stripe Transaction Log Table */}
      <div className="stripe-table-container">
        {/* Table Toolbar */}
        <div className="table-toolbar">
          <div className="toolbar-title">Recent Charges & Payments</div>

          <div className="toolbar-actions">
            <div className="filter-button-group">
              <button
                onClick={() => setStatusFilter('all')}
                className={`btn-status-filter ${statusFilter === 'all' ? 'active-all' : ''}`}
              >
                All Status
              </button>
              <button
                onClick={() => setStatusFilter('succeeded')}
                className={`btn-status-filter ${statusFilter === 'succeeded' ? 'active-success' : ''}`}
              >
                Succeeded
              </button>
              <button
                onClick={() => setStatusFilter('failed')}
                className={`btn-status-filter ${statusFilter === 'failed' ? 'active-failed' : ''}`}
              >
                Failed
              </button>
            </div>

            <div className="search-wrapper">
              <Search size={14} className="search-input-icon" />
              <input
                type="text"
                placeholder="Search customer, invoice ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input-stripe"
              />
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="table-responsive">
          <table className="stripe-data-table">
            <thead>
              <tr>
                <th>Invoice ID / Date</th>
                <th>Customer</th>
                <th>Plan / Description</th>
                <th>Method</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => {
                const isSuccess = tx.status === 'Succeeded'
                return (
                  <tr key={tx.id} className="stripe-table-row">
                    <td>
                      <div className="cell-invoice-id">{tx.id}</div>
                      <div className="cell-subtext">{tx.date}</div>
                    </td>
                    <td>
                      <div className="cell-customer-name">{tx.customer}</div>
                      <div className="cell-subtext">{tx.email}</div>
                    </td>
                    <td className="font-sans-text">{tx.plan}</td>
                    <td className="text-muted">{tx.paymentMethod}</td>
                    <td className="amount-bold">{tx.amount}</td>
                    <td>
                      <div className={`charge-status-pill ${isSuccess ? 'success' : 'failed'}`}>
                        {isSuccess ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                        {tx.status}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="stripe-table-footer">
          <span>Showing {filteredTransactions.length} processed charges</span>
          <span className="external-link-btn">
            Open Stripe Dashboard <ExternalLink size={11} />
          </span>
        </div>
      </div>
    </div>
  )
}