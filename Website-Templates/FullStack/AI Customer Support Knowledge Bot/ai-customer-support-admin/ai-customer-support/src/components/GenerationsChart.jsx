import React, { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// Default 30-Day Analytics Dataset
const defaultData = [
  { date: 'Aug 06', generations: 140, activeUsers: 22 },
  { date: 'Aug 10', generations: 210, activeUsers: 34 },
  { date: 'Aug 14', generations: 380, activeUsers: 48 },
  { date: 'Aug 18', generations: 310, activeUsers: 45 },
  { date: 'Aug 22', generations: 520, activeUsers: 62 },
  { date: 'Aug 26', generations: 690, activeUsers: 74 },
  { date: 'Aug 30', generations: 840, activeUsers: 81 },
  { date: 'Sep 04', generations: 920, activeUsers: 88 },
]

export default function GenerationsChart({ data = defaultData }) {
  const [metricFilter, setMetricFilter] = useState('both')

  return (
    <div className="bg-zinc-900/80 border border-zinc-800/80 rounded-xl p-5 space-y-4">
      {/* Header and Legend Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-zinc-100">
            Daily Generations vs. Active Agents
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            30-day timeline for listing generations and active user sessions.
          </p>
        </div>

        {/* Legend Filters */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <button
            onClick={() =>
              setMetricFilter(metricFilter === 'generations' ? 'both' : 'generations')
            }
            className={`flex items-center gap-1.5 px-2 py-1 rounded border transition-colors ${
              metricFilter === 'both' || metricFilter === 'generations'
                ? 'border-violet-500/30 bg-violet-500/10 text-violet-400'
                : 'border-transparent text-zinc-600'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500"></span> Generations
          </button>

          <button
            onClick={() =>
              setMetricFilter(metricFilter === 'activeUsers' ? 'both' : 'activeUsers')
            }
            className={`flex items-center gap-1.5 px-2 py-1 rounded border transition-colors ${
              metricFilter === 'both' || metricFilter === 'activeUsers'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                : 'border-transparent text-zinc-600'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Active Users
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis
              dataKey="date"
              stroke="#71717a"
              fontSize={11}
              tickLine={false}
            />
            <YAxis
              stroke="#71717a"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#09090b',
                borderColor: '#27272a',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#f4f4f5',
              }}
            />
            {(metricFilter === 'both' || metricFilter === 'generations') && (
              <Line
                type="monotone"
                dataKey="generations"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
              />
            )}
            {(metricFilter === 'both' || metricFilter === 'activeUsers') && (
              <Line
                type="monotone"
                dataKey="activeUsers"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}