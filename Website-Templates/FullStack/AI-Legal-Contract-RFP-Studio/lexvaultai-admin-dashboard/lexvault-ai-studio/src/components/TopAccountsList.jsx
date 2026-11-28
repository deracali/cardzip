import React from 'react';


const accounts = [
  {
    name: 'Morrison & Partners',
    docs: '2,450 docs',
    seats: '24 seats',
    tier: 'Enterprise',
    tierClass: 'enterprise',
    progress: 65,
  },
  {
    name: 'Apex Legal Group',
    docs: '1,820 docs',
    seats: '18 seats',
    tier: 'Enterprise',
    tierClass: 'enterprise',
    progress: 50,
  },
  {
    name: 'Redwood Corp',
    docs: '1,340 docs',
    seats: '12 seats',
    tier: 'Professional',
    tierClass: 'professional',
    progress: 40,
  },
  {
    name: 'DataShield Inc',
    docs: '980 docs',
    seats: '8 seats',
    tier: 'Professional',
    tierClass: 'professional',
    progress: 30,
  },
  {
    name: 'Vertex Counsel',
    docs: '650 docs',
    seats: '6 seats',
    tier: 'Starter',
    tierClass: 'starter',
    progress: 20,
  },
];

export default function TopAccountsList() {
  return (
    <div className="lex-accounts-card">
      <h3 className="lex-accounts-title">Top Enterprise Accounts</h3>

      <div className="lex-accounts-list">
        {accounts.map((account, index) => (
          <div key={index} className="lex-account-item">
            {/* Upper Content Row */}
            <div className="lex-account-header">
              <div className="lex-account-meta">
                <span className="lex-account-name">{account.name}</span>
                <span className="lex-account-details">
                  {account.docs} · {account.seats}
                </span>
              </div>
              <span className={`lex-tier-badge ${account.tierClass}`}>
                {account.tier}
              </span>
            </div>

            {/* Bottom Usage Progress Bar */}
            <div className="lex-progress-track">
              <div
                className="lex-progress-fill"
                style={{ width: `${account.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}