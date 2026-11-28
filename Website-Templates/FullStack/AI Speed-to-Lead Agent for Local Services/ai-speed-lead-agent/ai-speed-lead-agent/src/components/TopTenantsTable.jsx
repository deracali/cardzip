import React from 'react'


const tenants = [
  { id: 1, name: 'Ace Plumbing Co.', channels: ['WA', 'Call'], jobs: '312', revenue: '$8,450' },
  { id: 2, name: 'Valley HVAC Pros', channels: ['Call', 'Ads'], jobs: '284', revenue: '$7,200' },
  { id: 3, name: 'QuickFix Electrical', channels: ['WA', 'Ads'], jobs: '210', revenue: '$5,900' },
  { id: 4, name: 'Summit Roofing', channels: ['Call'], jobs: '185', revenue: '$5,100' },
  { id: 5, name: 'CleanPro Services', channels: ['WA'], jobs: '142', revenue: '$3,800' },
]

export default function TopTenantsTable() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">Top Tenants by Lead Volume</h3>
        <span className="text-subtle text-xs">Live metrics</span>
      </div>

      <table className="custom-table">
        <thead>
          <tr>
            <th className="w-8">#</th>
            <th>Company</th>
            <th className="text-center">Channels</th>
            <th className="text-right">Jobs</th>
            <th className="text-right">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {tenants.map((item) => (
            <tr key={item.id}>
              <td className="text-subtle">{item.id}</td>
              <td className="font-semibold text-white">{item.name}</td>
              <td>
                <div className="badge-group justify-center">
                  {item.channels.includes('WA') && <span className="channel-badge badge-wa">WA</span>}
                  {item.channels.includes('Call') && <span className="channel-badge badge-call">Call</span>}
                  {item.channels.includes('Ads') && <span className="channel-badge badge-ads">Ads</span>}
                </div>
              </td>
              <td className="text-right text-zinc-300">{item.jobs}</td>
              <td className="text-right text-emerald font-bold">{item.revenue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}