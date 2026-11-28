import React, { useState } from 'react'
import { DollarSign, Cpu, MessageSquare, Phone, TrendingUp, Calendar, Filter, Download } from 'lucide-react'


const costCards = [
  { title: 'Total AI & Comm Spend', value: '$12,450.80', change: '+12.4% vs last month', icon: DollarSign, color: '#10b981' },
  { title: 'Gemini Token Cost', value: '$5,210.30', change: '+8.1% vs last month', icon: Cpu, color: '#3b82f6' },
  { title: 'Meta WhatsApp API', value: '$4,120.50', change: '+15.3% vs last month', icon: MessageSquare, color: '#22c55e' },
  { title: 'Twilio Voice / SMS', value: '$3,120.00', change: '+2.0% vs last month', icon: Phone, color: '#f59e0b' },
]

const breakdownData = [
  { service: 'Gemini 1.5 Pro API', unitCost: '$0.0012 / 1k tokens', units: '4.34B Tokens', totalCost: '$5,210.30', ratio: '41.8%' },
  { service: 'WhatsApp Business API', unitCost: '$0.005 / msg', units: '824,100 Msgs', totalCost: '$4,120.50', ratio: '33.1%' },
  { service: 'Twilio Programmable Voice', unitCost: '$0.013 / min', units: '160,000 Mins', totalCost: '$2,080.00', ratio: '16.7%' },
  { service: 'Twilio SMS Gateway', unitCost: '$0.0079 / msg', units: '131,645 Msgs', totalCost: '$1,040.00', ratio: '8.4%' },
]

export default function CostsPage() {
  const [timeframe, setTimeframe] = useState('This Month')

  return (
    <div className="costs-container">
      {/* Top Header Bar */}
      <div className="costs-header">
        <div>
          <h2 className="costs-title">Cost & AI Resource Allocation</h2>
          <p className="costs-subtitle">Monitor API usage, model inference expenditures, and communication channels.</p>
        </div>
        <div className="header-actions">
          <div className="timeframe-selector">
            <Calendar size={14} />
            <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)}>
              <option>This Month</option>
              <option>Last Month</option>
              <option>Last Quarter</option>
            </select>
          </div>
          <button className="export-btn">
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="costs-stats-grid">
        {costCards.map((card, idx) => {
          const Icon = card.icon
          return (
            <div key={idx} className="cost-card">
              <div className="cost-card-header">
                <span className="card-title">{card.title}</span>
                <div className="icon-wrapper" style={{ color: card.color, backgroundColor: `${card.color}15` }}>
                  <Icon size={16} />
                </div>
              </div>
              <div className="card-value">{card.value}</div>
              <div className="card-subtext">
                <TrendingUp size={12} className="text-emerald" />
                <span>{card.change}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Breakdown Section */}
      <div className="costs-table-card">
        <div className="table-header-bar">
          <h3 className="section-title">Expense Breakdown by Provider</h3>
          <button className="filter-btn">
            <Filter size={14} />
            <span>Filter Category</span>
          </button>
        </div>
        <table className="costs-table">
          <thead>
            <tr>
              <th>Service Provider</th>
              <th>Unit Rate</th>
              <th className="text-right">Volume / Units</th>
              <th className="text-right">Total Cost</th>
              <th className="text-right">Share of Total</th>
            </tr>
          </thead>
          <tbody>
            {breakdownData.map((row, idx) => (
              <tr key={idx}>
                <td className="font-semibold text-white">{row.service}</td>
                <td className="font-mono text-subtle">{row.unitCost}</td>
                <td className="text-right font-medium">{row.units}</td>
                <td className="text-right text-emerald font-bold">{row.totalCost}</td>
                <td className="text-right font-mono text-subtle">{row.ratio}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}