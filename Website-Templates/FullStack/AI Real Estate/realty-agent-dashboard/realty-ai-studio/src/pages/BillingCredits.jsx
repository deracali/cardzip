import React, { useState } from 'react'

const transactions = [
  {
    id: 'INV-2026-004',
    date: 'Sep 1, 2026',
    description: 'Pro Agent Monthly Subscription',
    amount: '$49.00',
    creditsAdded: '+500 Credits',
    status: 'Paid',
  },
  {
    id: 'INV-2026-003',
    date: 'Aug 15, 2026',
    description: 'Credit Top-Up Pack (Boost)',
    amount: '$15.00',
    creditsAdded: '+200 Credits',
    status: 'Paid',
  },
  {
    id: 'INV-2026-002',
    date: 'Aug 1, 2026',
    description: 'Pro Agent Monthly Subscription',
    amount: '$49.00',
    creditsAdded: '+500 Credits',
    status: 'Paid',
  },
  {
    id: 'INV-2026-001',
    date: 'Jul 1, 2026',
    description: 'Starter Plan Subscription',
    amount: '$29.00',
    creditsAdded: '+250 Credits',
    status: 'Paid',
  },
]

export default function BillingCredits() {
  const [activePlan, setActivePlan] = useState('Pro Agent')
  const creditsUsed = 340
  const creditsTotal = 500
  const creditPercentage = Math.round((creditsUsed / creditsTotal) * 100)

  return (
    <div className="billing-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Billing & AI Credits</h1>
          <p className="page-subtitle">
            Manage your plan subscription, monitor AI generation credits, and view invoices.
          </p>
        </div>
        <button className="btn-sparkle">✨ Buy Extra Credits</button>
      </div>

      {/* Overview Cards: Credits & Subscription Status */}
      <div className="billing-summary-grid">
        {/* Credits Balance Card */}
        <div className="summary-card">
          <div className="card-top">
            <span className="card-label">AI Generation Credits</span>
            <span className="pill-badge">Monthly Cycle</span>
          </div>

          <div className="credits-number-row">
            <span className="credits-remaining">{creditsTotal - creditsUsed}</span>
            <span className="credits-total">/ {creditsTotal} Remaining</span>
          </div>

          <div className="progress-bar-wrapper">
            <div
              className="progress-bar-fill"
              style={{ width: `${creditPercentage}%` }}
            />
          </div>

          <p className="usage-subtext">
            {creditsUsed} credits used this period ({creditPercentage}%). Resets on Oct 1, 2026.
          </p>
        </div>

        {/* Current Plan Card */}
        <div className="summary-card">
          <div className="card-top">
            <span className="card-label">Current Subscription</span>
            <span className="status-tag published">Active</span>
          </div>

          <div className="plan-info-row">
            <span className="plan-name">Pro Agent Plan</span>
            <span className="plan-price">$49 <span>/mo</span></span>
          </div>

          <p className="payment-method-text">
            💳 Visa ending in <strong>4242</strong> • Renews automatically on <strong>Oct 1, 2026</strong>
          </p>

          <div className="card-actions">
            <button className="btn-secondary-sm">Update Payment</button>
            <button className="btn-secondary-sm outline">Cancel Plan</button>
          </div>
        </div>
      </div>

      {/* Subscription Tier Cards */}
      <div className="plans-section">
        <h3 className="section-heading">Available Subscription Plans</h3>

        <div className="plans-grid">
          {/* Starter Plan */}
          <div className={`plan-card ${activePlan === 'Starter' ? 'current' : ''}`}>
            <h4 className="plan-title">Starter</h4>
            <div className="plan-cost">$29 <span>/month</span></div>
            <p className="plan-desc">For solo agents starting out with AI listings.</p>
            <ul className="plan-features">
              <li>✓ 250 AI Credits / mo</li>
              <li>✓ MLS Descriptions & Ads</li>
              <li>✓ High-Res Flyer Exports</li>
              <li>✓ Standard Support</li>
            </ul>
            <button
              className={`btn-plan ${activePlan === 'Starter' ? 'active-btn' : ''}`}
              onClick={() => setActivePlan('Starter')}
            >
              {activePlan === 'Starter' ? 'Current Plan' : 'Downgrade'}
            </button>
          </div>

          {/* Pro Agent Plan */}
          <div className={`plan-card highlighted ${activePlan === 'Pro Agent' ? 'current' : ''}`}>
            <div className="popular-badge">MOST POPULAR</div>
            <h4 className="plan-title">Pro Agent</h4>
            <div className="plan-cost">$49 <span>/month</span></div>
            <p className="plan-desc">For active realtors needing daily social & listing automation.</p>
            <ul className="plan-features">
              <li>✓ 500 AI Credits / mo</li>
              <li>✓ Video Scripts & Voice Narration</li>
              <li>✓ Social Studio & Auto Scheduler</li>
              <li>✓ Priority AI Processing</li>
            </ul>
            <button
              className={`btn-plan ${activePlan === 'Pro Agent' ? 'active-btn' : ''}`}
              onClick={() => setActivePlan('Pro Agent')}
            >
              {activePlan === 'Pro Agent' ? 'Current Plan' : 'Upgrade to Pro'}
            </button>
          </div>

          {/* Team / Agency Plan */}
          <div className={`plan-card ${activePlan === 'Agency' ? 'current' : ''}`}>
            <h4 className="plan-title">Agency & Team</h4>
            <div className="plan-cost">$129 <span>/month</span></div>
            <p className="plan-desc">For brokerage teams with multiple agents and high volume.</p>
            <ul className="plan-features">
              <li>✓ 1,500 AI Credits / mo</li>
              <li>✓ 5 Team Member Seats</li>
              <li>✓ Custom Brand Templates</li>
              <li>✓ Dedicated Account Manager</li>
            </ul>
            <button
              className={`btn-plan ${activePlan === 'Agency' ? 'active-btn' : ''}`}
              onClick={() => setActivePlan('Agency')}
            >
              {activePlan === 'Agency' ? 'Current Plan' : 'Upgrade to Agency'}
            </button>
          </div>
        </div>
      </div>

      {/* Transaction History Table */}
      <div className="history-section">
        <h3 className="section-heading">Billing & Credit History</h3>
        <div className="table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Date</th>
                <th>Description</th>
                <th>Credits Added</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="tx-id">{tx.id}</td>
                  <td>{tx.date}</td>
                  <td>{tx.description}</td>
                  <td className="tx-credits">{tx.creditsAdded}</td>
                  <td className="tx-amount">{tx.amount}</td>
                  <td>
                    <span className="status-tag published">{tx.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}