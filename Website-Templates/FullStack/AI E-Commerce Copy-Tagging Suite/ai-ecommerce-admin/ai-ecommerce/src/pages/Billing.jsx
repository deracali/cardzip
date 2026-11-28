import React from 'react';
import { 
  CreditCard, 
  Receipt, 
  Zap, 
  CheckCircle, 
  AlertCircle, 
  Download, 
  ExternalLink,
  ShieldCheck,
  Plus
} from 'lucide-react';


const invoiceHistory = [
  { id: 'INV-2026-009', date: 'Sep 01, 2026', amount: '$299.00', plan: 'Enterprise Plan (Monthly)', status: 'Paid', pdf: 'inv_sep_2026.pdf' },
  { id: 'INV-2026-008', date: 'Aug 01, 2026', amount: '$299.00', plan: 'Enterprise Plan (Monthly)', status: 'Paid', pdf: 'inv_aug_2026.pdf' },
  { id: 'INV-2026-007', date: 'Jul 01, 2026', amount: '$299.00', plan: 'Enterprise Plan (Monthly)', status: 'Paid', pdf: 'inv_jul_2026.pdf' },
  { id: 'INV-2026-006', date: 'Jun 01, 2026', amount: '$299.00', plan: 'Enterprise Plan (Monthly)', status: 'Paid', pdf: 'inv_jun_2026.pdf' },
];

export default function Billing() {
  return (
    <div className="billing-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Billing & Subscriptions</h1>
          <p className="page-subtitle">Manage subscription tiers, payment methods, invoices, and API usage allocation.</p>
        </div>
        <button className="primary-btn">
          <Zap size={16} /> Upgrade Plan
        </button>
      </div>

      {/* Top Banner / Plan Summary */}
      <div className="plan-summary-card">
        <div className="plan-info-group">
          <div className="plan-badge-title">
            <span className="current-plan-badge">Enterprise Tier</span>
            <span className="active-pill"><CheckCircle size={12} /> Active</span>
          </div>
          <h2 className="plan-price">$299<span>/month</span></h2>
          <p className="plan-renews">Renews automatically on <strong>October 1, 2026</strong> via Visa •••• 4242</p>
        </div>
        <div className="plan-actions">
          <button className="secondary-btn">Cancel Subscription</button>
          <button className="accent-btn">Change Plan</button>
        </div>
      </div>

      {/* Usage Quotas Section */}
      <div className="billing-card">
        <div className="card-header">
          <h3 className="card-title">Current Billing Cycle Usage</h3>
          <span className="usage-period">Sep 01, 2026 - Sep 30, 2026</span>
        </div>
        
        <div className="usage-grid">
          <div className="usage-metric">
            <div className="usage-labels">
              <span className="metric-title">API Requests</span>
              <span className="metric-value">642,100 / 1,000,000</span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: '64.2%', backgroundColor: '#00bac6' }} />
            </div>
            <span className="metric-subtext">64.2% consumed (357,900 remaining)</span>
          </div>

          <div className="usage-metric">
            <div className="usage-labels">
              <span className="metric-title">LLM Token Pool</span>
              <span className="metric-value">42.8M / 50.0M</span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: '85.6%', backgroundColor: '#a855f7' }} />
            </div>
            <span className="metric-subtext">85.6% consumed (7.2M remaining)</span>
          </div>

          <div className="usage-metric">
            <div className="usage-labels">
              <span className="metric-title">Connected Stores</span>
              <span className="metric-value">4 / 10</span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: '40%', backgroundColor: '#10b981' }} />
            </div>
            <span className="metric-subtext">6 slots available</span>
          </div>
        </div>
      </div>

      {/* Payment Methods & Billing Info Split */}
      <div className="billing-split-grid">
        {/* Payment Methods */}
        <div className="billing-card">
          <div className="card-header">
            <h3 className="card-title">Payment Methods</h3>
            <button className="icon-btn-text"><Plus size={14} /> Add Card</button>
          </div>
          <div className="payment-method-list">
            <div className="payment-card active">
              <div className="card-brand">
                <CreditCard size={20} className="card-icon" />
                <div>
                  <span className="card-name">Visa ending in 4242</span>
                  <span className="card-exp">Expires 12/28 • Default</span>
                </div>
              </div>
              <span className="default-pill">Default</span>
            </div>
            
            <div className="payment-card">
              <div className="card-brand">
                <CreditCard size={20} className="card-icon muted" />
                <div>
                  <span className="card-name">Mastercard ending in 8819</span>
                  <span className="card-exp">Expires 08/27</span>
                </div>
              </div>
              <button className="make-default-btn">Make Default</button>
            </div>
          </div>
        </div>

        {/* Billing Details */}
        <div className="billing-card">
          <div className="card-header">
            <h3 className="card-title">Billing Details</h3>
            <button className="icon-btn-text">Edit</button>
          </div>
          <div className="billing-details-content">
            <div className="detail-row">
              <span className="detail-label">Company Name</span>
              <span className="detail-value">LuxeApparel Co.</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Billing Email</span>
              <span className="detail-value">billing@luxeapparel.co</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Tax ID / VAT</span>
              <span className="detail-value mono-text">US984029104</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Billing Address</span>
              <span className="detail-value">100 Enterprise Way, Suite 400<br />San Francisco, CA 94107</span>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice History Table */}
      <div className="billing-card">
        <div className="card-header">
          <h3 className="card-title">Invoice & Payment History</h3>
          <button className="secondary-btn-sm"><Receipt size={14} /> Download All</button>
        </div>
        <table className="invoices-table">
          <thead>
            <tr>
              <th>INVOICE NUMBER</th>
              <th>DATE</th>
              <th>DESCRIPTION</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
              <th className="text-right">INVOICE</th>
            </tr>
          </thead>
          <tbody>
            {invoiceHistory.map((invoice) => (
              <tr key={invoice.id}>
                <td className="mono-text font-weight-bold">{invoice.id}</td>
                <td className="date-cell">{invoice.date}</td>
                <td>{invoice.plan}</td>
                <td className="mono-text">{invoice.amount}</td>
                <td>
                  <span className="status-pill paid">
                    <CheckCircle size={12} /> {invoice.status}
                  </span>
                </td>
                <td className="text-right">
                  <button className="download-btn">
                    <Download size={14} /> PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}