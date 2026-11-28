import React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'


const data = [
  { month: 'Jan', twilio: 25, whatsapp: 15, gemini: 10 },
  { month: 'Feb', twilio: 35, whatsapp: 22, gemini: 18 },
  { month: 'Mar', twilio: 50, whatsapp: 30, gemini: 25 },
  { month: 'Apr', twilio: 48, whatsapp: 32, gemini: 28 },
  { month: 'May', twilio: 52, whatsapp: 40, gemini: 36 },
  { month: 'Jun', twilio: 65, whatsapp: 48, gemini: 42 },
  { month: 'Jul', twilio: 75, whatsapp: 55, gemini: 50 },
]

export default function UsageInfrastructureCosts() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">Usage & Infrastructure Costs</h3>
        <p className="card-subtitle">
          Twilio Voice/SMS & Meta WhatsApp API Costs vs. Gemini Token Consumption
        </p>
      </div>

      <div className="chart-container-large">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            {/* SVG Gradient Definitions for Deep Vertical Fills */}
            <defs>
              <linearGradient id="twilioGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="whatsappGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="geminiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#a855f7" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            {/* Dense Vertical Grid Lines matching the image */}
            <CartesianGrid vertical={true} horizontal={false} stroke="#1f1f23" strokeDasharray="0" />

            <XAxis
              dataKey="month"
              stroke="#52525b"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#27272a' }}
            />
            <YAxis hide />

            <Tooltip
              contentStyle={{
                backgroundColor: '#18181b',
                borderColor: '#27272a',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '12px',
              }}
            />

            <Area
              type="monotone"
              dataKey="twilio"
              stroke="#f59e0b"
              fill="url(#twilioGrad)"
              strokeWidth={2}
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="whatsapp"
              stroke="#10b981"
              fill="url(#whatsappGrad)"
              strokeWidth={2}
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="gemini"
              stroke="#a855f7"
              fill="url(#geminiGrad)"
              strokeWidth={2}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="legend-container">
        <div className="legend-item"><span className="legend-dot bg-amber" /> Twilio API</div>
        <div className="legend-item"><span className="legend-dot bg-emerald" /> Meta WhatsApp</div>
        <div className="legend-item"><span className="legend-dot bg-purple" /> Gemini AI Tokens</div>
      </div>
    </div>
  )
}