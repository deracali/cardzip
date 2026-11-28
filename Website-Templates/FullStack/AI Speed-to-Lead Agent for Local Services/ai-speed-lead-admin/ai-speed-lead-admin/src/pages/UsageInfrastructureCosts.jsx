import React from 'react'
import {
  DollarSign,
  TrendingUp,
  Cpu,
  MessageSquare,
  PhoneCall,
  ArrowUpRight,
} from 'lucide-react'


export default function VisionLLMUsage() {
  return (
    <div className="costs-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Infrastructure & API Costs</h1>
          <p className="page-subtitle">
            Track token consumption, telephony spend, and operational infrastructure costs.
          </p>
        </div>
        <div className="timeframe-selector">
          <button className="active">30 Days</button>
          <button>Quarter</button>
          <button>Year</button>
        </div>
      </div>

      {/* Top Metric Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <span>Total API Spend</span>
            <div className="icon-wrapper green">
              <DollarSign size={16} />
            </div>
          </div>
          <div className="metric-value">$14,280.50</div>
          <div className="metric-change positive">
            <TrendingUp size={14} /> +12.4% vs last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span>Twilio Voice / SMS</span>
            <div className="icon-wrapper yellow">
              <PhoneCall size={16} />
            </div>
          </div>
          <div className="metric-value">$6,840.20</div>
          <div className="metric-subtext">48,200 connected minutes</div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span>Gemini AI Tokens</span>
            <div className="icon-wrapper purple">
              <Cpu size={16} />
            </div>
          </div>
          <div className="metric-value">$4,910.80</div>
          <div className="metric-subtext">142M tokens processed</div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span>Meta WhatsApp API</span>
            <div className="icon-wrapper blue">
              <MessageSquare size={16} />
            </div>
          </div>
          <div className="metric-value">$2,529.50</div>
          <div className="metric-subtext">32,100 conversations</div>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="table-container">
        <div className="table-header">
          <h2>Provider Breakdown</h2>
        </div>
        <table className="costs-table">
          <thead>
            <tr>
              <th>PROVIDER / SERVICE</th>
              <th>RESOURCE TYPE</th>
              <th>USAGE VOLUME</th>
              <th>AVG COST / UNIT</th>
              <th>TOTAL COST</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">Twilio Programmable Voice</td>
              <td>Inbound/Outbound Telephony</td>
              <td>38,400 mins</td>
              <td>$0.0130 / min</td>
              <td className="font-semibold">$4,992.00</td>
            </tr>
            <tr>
              <td className="font-semibold">Gemini 1.5 Pro AI</td>
              <td>LLM Processing Tokens</td>
              <td>85.2M tokens</td>
              <td>$0.000035 / token</td>
              <td className="font-semibold">$2,982.00</td>
            </tr>
            <tr>
              <td className="font-semibold">Meta WhatsApp Business API</td>
              <td>Automated Agent Messaging</td>
              <td>32,100 msgs</td>
              <td>$0.0788 / msg</td>
              <td className="font-semibold">$2,529.50</td>
            </tr>
            <tr>
              <td className="font-semibold">Gemini 1.5 Flash AI</td>
              <td>Quick Extraction Tokens</td>
              <td>56.8M tokens</td>
              <td>$0.000034 / token</td>
              <td className="font-semibold">$1,928.80</td>
            </tr>
            <tr>
              <td className="font-semibold">Twilio Programmable SMS</td>
              <td>SMS Notifications</td>
              <td>9,800 SMS</td>
              <td>$0.0079 / msg</td>
              <td className="font-semibold">$1,848.20</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}