import React from 'react'
import { Phone, MessageSquare, Globe } from 'lucide-react'

const tenants = [
  { id: 1, name: 'Rivera HVAC', booked: '1,240', revenue: '$28,450', channels: ['whatsapp', 'phone', 'web'] },
  { id: 2, name: 'Sunshine Plumbing', booked: '962', revenue: '$22,100', channels: ['whatsapp', 'phone'] },
  { id: 3, name: 'Peak Roofing Co.', booked: '748', revenue: '$19,850', channels: ['phone', 'web'] },
  { id: 4, name: 'Atlas Electrical', booked: '612', revenue: '$14,300', channels: ['whatsapp', 'phone', 'web'] },
  { id: 5, name: 'GreenLeaf Landscaping', booked: '498', revenue: '$9,200', channels: ['whatsapp', 'web'] },
]

export default function TopTenants() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">Top Tenants by Lead Volume</h3>
      </div>

      <table className="lex-table">
        <thead>
          <tr>
            <th className="w-12">#</th>
            <th>Company Name</th>
            <th className="text-center">Active Channels</th>
            <th className="text-right">Booked</th>
            <th className="text-right">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {tenants.map((item) => {
            const hasWhatsapp = item.channels.includes('whatsapp')
            const hasPhone = item.channels.includes('phone')
            const hasWeb = item.channels.includes('web')

            return (
              <tr key={item.id}>
                <td className="text-zinc-500 font-medium">{item.id}</td>
                <td className="font-semibold text-white">{item.name}</td>
                <td className="align-middle">
                  <div className="inline-flex flex-row items-center justify-center gap-2 w-full">
                    
                    {/* WhatsApp Icon */}
                    <MessageSquare
                      size={15}
                      style={{ color: hasWhatsapp ? '#10b981' : '#3f3f46' }}
                      className={hasWhatsapp ? 'fill-current' : ''}
                    />

                    {/* Phone Icon */}
                    <Phone
                      size={15}
                      style={{ color: hasPhone ? '#f59e0b' : '#3f3f46' }}
                      className={hasPhone ? 'fill-current' : ''}
                    />

                    {/* Web Icon */}
                    <Globe
                      size={15}
                      style={{ color: hasWeb ? '#3b82f6' : '#3f3f46' }}
                    />

                  </div>
                </td>
                <td className="text-right text-zinc-300 font-medium">{item.booked}</td>
                <td className="text-right text-emerald-400 font-bold">{item.revenue}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}