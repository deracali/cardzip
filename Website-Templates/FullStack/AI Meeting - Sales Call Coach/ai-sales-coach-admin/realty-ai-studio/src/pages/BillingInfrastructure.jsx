import React from 'react';


export default function BillingInfrastructure() {
  return (
    <div className="billing-infra-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Billing & Infrastructure</h1>
          <p className="page-subtitle">
            Manage your Enterprise plan, LLM token consumption, and cloud infrastructure budgets
          </p>
        </div>

        <button className="btn-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Upgrade / Add Credits
        </button>
      </div>

      {/* Main Grid: Plan Details & Budget Cards */}
      <div className="billing-grid">
        {/* Active Plan Card */}
        <div className="plan-card">
          <div className="card-top">
            <span className="summary-label">CURRENT PLAN</span>
            <span className="plan-badge">Enterprise Tier</span>
          </div>

          <div className="plan-pricing">
            <span className="price">$1,840</span>
            <span className="period">/ $2,500 monthly budget limit</span>
          </div>

          <p className="plan-meta">
            Billing cycle resets in <strong>9 days</strong> (October 1, 2026). Payments processed via corporate invoice.
          </p>

          <div className="budget-bar-section">
            <div className="bar-labels">
              <span>Monthly Budget Consumed</span>
              <span className="text-cyan font-bold">73.6%</span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-fill cyan" style={{ width: '73.6%' }}></div>
            </div>
          </div>
        </div>

        {/* Breakdown Breakdown */}
        <div className="infra-breakdown-card">
          <h3>INFRASTRUCTURE COST BREAKDOWN</h3>

          <div className="breakdown-list">
            <div className="breakdown-item">
              <div className="item-info">
                <span className="dot compute"></span>
                <span>Compute Infrastructure (Audio Processing & Streaming)</span>
              </div>
              <span className="item-cost">$1,120.00</span>
            </div>

            <div className="breakdown-item">
              <div className="item-info">
                <span className="dot tokens"></span>
                <span>LLM Token Usage (GPT-4o & Claude 3.5 Sonnet)</span>
              </div>
              <span className="item-cost">$540.00</span>
            </div>

            <div className="breakdown-item">
              <div className="item-info">
                <span className="dot storage"></span>
                <span>Recording Vault & Vector Index Storage</span>
              </div>
              <span className="item-cost">$180.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Invoices Table */}
      <div className="invoices-container">
        <div className="container-header">
          <h3>RECENT INVOICES</h3>
        </div>
        <table className="invoices-table">
          <thead>
            <tr>
              <th>INVOICE NUMBER</th>
              <th>DATE</th>
              <th>AMOUNT</th>
              <th>PAYMENT METHOD</th>
              <th className="text-right">STATUS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono text-cyan">INV-2026-08</td>
              <td className="text-muted">Aug 31, 2026</td>
              <td>$2,410.00</td>
              <td className="text-muted">ACH Direct Debit (•••• 8821)</td>
              <td className="text-right">
                <span className="status-pill active"><span className="dot"></span>Paid</span>
              </td>
            </tr>
            <tr>
              <td className="font-mono text-cyan">INV-2026-07</td>
              <td className="text-muted">Jul 31, 2026</td>
              <td>$2,280.00</td>
              <td className="text-muted">ACH Direct Debit (•••• 8821)</td>
              <td className="text-right">
                <span className="status-pill active"><span className="dot"></span>Paid</span>
              </td>
            </tr>
            <tr>
              <td className="font-mono text-cyan">INV-2026-06</td>
              <td className="text-muted">Jun 30, 2026</td>
              <td>$2,150.00</td>
              <td className="text-muted">ACH Direct Debit (•••• 8821)</td>
              <td className="text-right">
                <span className="status-pill active"><span className="dot"></span>Paid</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}