import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const defaultData = [
  {
    model: '3.5-flash',
    tokens: 820,
    cost: 14.20,
  },
  {
    model: '3.1-flash-lite',
    tokens: 660,
    cost: 4.22,
  },
]

export default function TokenCostChart({ data = defaultData }) {
  return (
    <div className="bg-zinc-900/80 border border-zinc-800/80 rounded-xl p-5 space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-zinc-100">
          Token Consumption & Cost Breakdown
        </h2>
        <p className="text-xs text-zinc-400 mt-0.5">
          Gemini API usage telemetry and estimated costs by model tier.
        </p>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="model" stroke="#71717a" fontSize={11} tickLine={false} />
            <YAxis stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#09090b',
                borderColor: '#27272a',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#f4f4f5',
              }}
            />
            <Bar
              dataKey="tokens"
              name="Tokens (k)"
              fill="#8b5cf6"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="cost"
              name="Est. Cost ($)"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}