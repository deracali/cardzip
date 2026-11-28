import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from 'recharts'


const latencyData = [
  { time: '00:00', success: 95, delay: 28 },
  { time: '04:00', success: 95, delay: 26 },
  { time: '08:00', success: 92, delay: 70 },
  { time: '12:00', success: 90, delay: 82 },
  { time: '16:00', success: 94, delay: 68 },
  { time: '20:00', success: 94, delay: 52 },
  { time: 'Now', success: 95, delay: 45 },
]

export default function LeadBridgeLatency() {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">Lead Bridge Latency & Connection Rate</h3>
        <p className="card-subtitle">
          Amber: Response Delay (s) | Emerald: Agent-to-Lead Connection Success (%)
        </p>
      </div>

      <div className="chart-container-large">
        <ResponsiveContainer width="100%" height={210}>
          <BarChart data={latencyData} barGap={-18}>
            <XAxis dataKey="time" stroke="#52525b" fontSize={11} tickLine={false} />
            <YAxis hide />
            <Bar dataKey="success" fill="#10b981" radius={[4, 4, 0, 0]} barSize={18} />
            <Bar dataKey="delay" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={8} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}