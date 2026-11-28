import React from 'react'
import {
  CreditCard,
  CheckCircle2,
  Download,
  Zap,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react'


export default function Billing() {
  return (
    <div className="billing-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Billing & Subscriptions</h1>
          <p className="page-subtitle">
            Manage platform subscription tiers, invoices, and billing contact details.
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="billing-grid">
        {/* Current Plan Card */}
        <div className="billing-card highlight">
          <div className="plan-badge">CURRENT PLAN</div>
          <div className="plan-header">
            <div>
              <h2 className="plan-title">Enterprise Scale</h2>
              <p className="plan-desc">Unlimited automated voice & WhatsApp workers</p>
            </div>
            <div className="plan-price">
              $1,200 <span>/ mo</span>
            </div>
          </div>

          <div className="plan-features">
            <div className="feature-item">
              <CheckCircle2 size={14} className="text-emerald" /> Up to 100 Active Tenants
            </div>
            <div className="feature-item">
              <CheckCircle2 size={14} className="text-emerald" /> Sub-second Lead Bridge Latency
            </div>
            <div className="feature-item">
              <CheckCircle2 size={14} className="text-emerald" /> Dedicated Gemini & Twilio Gateways
            </div>
          </div>

          <div className="card-actions">
            <button className="btn-primary">Upgrade Tier</button>
            <button className="btn-secondary">Change Plan</button>
          </div>
        </div>

        {/* Payment Method Card */}
        <div className="billing-card">
          <h3 className="card-heading">Payment Method</h3>
          <div className="payment-method-box">
            <div className="payment-icon">
              <CreditCard size={20} />
            </div>
            <div className="payment-details">
              <span className="card-number">•••• •••• •••• 4242</span>
              <span className="card-expiry">Expires 12/2028</span>
            </div>
            <span className="default-badge">DEFAULT</span>
          </div>

          <div className="security-notice">
            <ShieldCheck size={14} className="text-emerald" />
            <span>Encrypted via Stripe Payments</span>
          </div>

          <button className="btn-secondary full-width margin-top">
            Update Payment Method
          </button>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="table-container">
        <div className="table-header">
          <h2>Billing History & Invoices</h2>
        </div>
        <table className="invoices-table">
          <thead>
            <tr>
              <th>INVOICE NUMBER</th>
              <th>BILLING DATE</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
              <th className="text-right">INVOICE PDF</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono">INV-2026-009</td>
              <td>Sep 01, 2026</td>
              <td className="font-semibold">$1,200.00</td>
              <td>
                <span className="status-badge active">
                  <CheckCircle2 size={12} /> Paid
                </span>
              </td>
              <td className="text-right">
                <button className="icon-btn" title="Download Invoice">
                  <Download size={15} />
                </button>
              </td>
            </tr>
            <tr>
              <td className="font-mono">INV-2026-008</td>
              <td>Aug 01, 2026</td>
              <td className="font-semibold">$1,200.00</td>
              <td>
                <span className="status-badge active">
                  <CheckCircle2 size={12} /> Paid
                </span>
              </td>
              <td className="text-right">
                <button className="icon-btn" title="Download Invoice">
                  <Download size={15} />
                </button>
              </td>
            </tr>
            <tr>
              <td className="font-mono">INV-2026-007</td>
              <td>Jul 01, 2026</td>
              <td className="font-semibold">$1,200.00</td>
              <td>
                <span className="status-badge active">
                  <CheckCircle2 size={12} /> Paid
                </span>
              </td>
              <td className="text-right">
                <button className="icon-btn" title="Download Invoice">
                  <Download size={15} />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}