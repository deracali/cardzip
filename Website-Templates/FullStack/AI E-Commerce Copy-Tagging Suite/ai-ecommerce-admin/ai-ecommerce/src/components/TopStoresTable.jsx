import React from 'react';

const stores = [
  {
    name: 'LuxeApparel.co',
    plan: 'Enterprise',
    skus: '12,400',
    tokens: '2.1M',
  },
  {
    name: 'NordicDesign.store',
    plan: 'Pro',
    skus: '9,850',
    tokens: '1.6M',
  },
  {
    name: 'SoleStep-Footwear',
    plan: 'Enterprise',
    skus: '8,920',
    tokens: '1.4M',
  },
  {
    name: 'GlowAura-Beauty',
    plan: 'Pro',
    skus: '7,410',
    tokens: '1.1M',
  },
  {
    name: 'TheGearDrop',
    plan: 'Pro',
    skus: '5,300',
    tokens: '0.8M',
  },
];

export default function TopStoresTable() {
  return (
    <div className="top-stores-card">
      <h3 className="top-stores-title">Top Stores by Volume</h3>

      <div className="table-responsive">
        <table className="top-stores-table">
          <thead>
            <tr>
              <th className="th-store">STORE NAME</th>
              <th className="th-plan">PLAN</th>
              <th className="th-skus">SKUS</th>
              <th className="th-tokens">TOKENS</th>
            </tr>
          </thead>
          <tbody>
            {stores.map((store, index) => (
              <tr key={index}>
                <td className="td-store">{store.name}</td>
                <td className="td-plan">
                  <span
                    className={`plan-badge ${
                      store.plan === 'Enterprise' ? 'enterprise' : 'pro'
                    }`}
                  >
                    {store.plan}
                  </span>
                </td>
                <td className="td-skus">{store.skus}</td>
                <td className="td-tokens">{store.tokens}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}