import React from 'react';
import { 
  CreditCard, 
  Receipt, 
  Download, 
  Check, 
  Sparkles, 
  ShieldCheck,
  Building2,
  ExternalLink
} from 'lucide-react';


export default function Billing() {
  const currentPlan = {
    name: 'Enterprise Plan',
    price: '$499',
    cycle: '/month',
    renewalDate: 'October 15, 2026',
    status: 'Active',
    seatsUsed: 18,
    seatsTotal: 25,
    features: [
      'Unlimited Legal Document Pipelines',
      'Priority Vector Indexing & RAG',
      '20M Token Monthly Allocation',
      'Dedicated Account Manager',
      'Custom SLA & Audit Trail Retention'
    ]
  };

  const paymentMethod = {
    brand: 'Visa',
    last4: '4242',
    exp: '12/28',
    holder: 'Sarah Chen'
  };

  const invoiceHistory = [
    { id: 'INV-2026-009', date: 'Sep 01, 2026', amount: '$499.00', status: 'Paid' },
    { id: 'INV-2026-008', date: 'Aug 01, 2026', amount: '$499.00', status: 'Paid' },
    { id: 'INV-2026-007', date: 'Jul 01, 2026', amount: '$499.00', status: 'Paid' },
    { id: 'INV-2026-006', date: 'Jun 01, 2026', amount: '$499.00', status: 'Paid' },
  ];

  return (
    <div className="bill-container">
      {/* Top Banner - Current Active Plan */}
      <div className="bill-card bill-hero-card">
        <div className="bill-hero-header">
          <div>
            <span className="bill-badge-active">
              <Sparkles size={12} />
              {currentPlan.status} Subscriptions
            </span>
            <h2 className="bill-plan-title">{currentPlan.name}</h2>
            <p className="bill-plan-sub">Renews on {currentPlan.renewalDate}</p>
          </div>
          <div className="bill-price-tag">
            <span className="bill-amount">{currentPlan.price}</span>
            <span className="bill-cycle">{currentPlan.cycle}</span>
          </div>
        </div>

        <div className="bill-seat-usage">
          <div className="bill-seat-label">
            <span>Seat Usage ({currentPlan.seatsUsed} / {currentPlan.seatsTotal} Active Seats)</span>
            <span>72% Allocated</span>
          </div>
          <div className="bill-progress-bg">
            <div className="bill-progress-fill" style={{ width: '72%' }}></div>
          </div>
        </div>

        <div className="bill-features-list">
          {currentPlan.features.map((feat, idx) => (
            <div key={idx} className="bill-feature-item">
              <Check size={14} className="bill-check-icon" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Payment Method & Invoices */}
      <div className="bill-grid bill-grid-2">
        {/* Payment Method Card */}
        <div className="bill-card">
          <div className="bill-card-header">
            <h3 className="bill-section-title">Payment Method</h3>
            <button className="bill-btn-ghost">Update Method</button>
          </div>

          <div className="bill-payment-box">
            <div className="bill-card-icon-box">
              <CreditCard size={20} className="bill-card-icon" />
            </div>
            <div className="bill-payment-details">
              <span className="bill-card-name">{paymentMethod.brand} ending in {paymentMethod.last4}</span>
              <span className="bill-card-sub">Expires {paymentMethod.exp} • Cardholder: {paymentMethod.holder}</span>
            </div>
          </div>

          <div className="bill-tax-box">
            <div className="bill-tax-row">
              <Building2 size={16} className="bill-tax-icon" />
              <div>
                <span className="bill-tax-title">Tax & Invoicing Entity</span>
                <span className="bill-tax-sub">LexVault AI Technologies Inc. (VAT: US94810293)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Invoices History Card */}
        <div className="bill-card">
          <div className="bill-card-header">
            <h3 className="bill-section-title">Billing History</h3>
            <button className="bill-btn-ghost">
              <span>Stripe Portal</span>
              <ExternalLink size={12} />
            </button>
          </div>

          <div className="bill-table-container">
            <table className="bill-table">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {invoiceHistory.map((inv, i) => (
                  <tr key={i}>
                    <td className="bill-bold">{inv.id}</td>
                    <td className="bill-muted">{inv.date}</td>
                    <td>{inv.amount}</td>
                    <td>
                      <button className="bill-download-btn" title="Download PDF">
                        <Download size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}