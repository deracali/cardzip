import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

const chartData = [
  { month: 'Mar', tokens: 30, cost: 12 },
  { month: 'Apr', tokens: 55, cost: 25 },
  { month: 'May', tokens: 88, cost: 35 },
  { month: 'Jun', tokens: 105, cost: 58 },
  { month: 'Jul', tokens: 120, cost: 70 },
  { month: 'Aug', tokens: 140, cost: 88 },
];

export default function TokenCostAnalyticsChart() {
  const [timeframe, setTimeframe] = useState('Last 6 Months');

  return (
    <div className="lex-chart-card">
      {/* Card Header */}
      <div className="lex-chart-header">
        <div className="lex-chart-title-group">
          <h3 className="lex-chart-title">AI Token Consumption vs API Cost</h3>
          <p className="lex-chart-subtitle">
            Correlation between context parsing and underlying LLM costs
          </p>
        </div>

        {/* Timeframe Selector Dropdown */}
        <div className="lex-dropdown-wrapper">
          <button className="lex-dropdown-btn">
            <span>{timeframe}</span>
            <ChevronDown size={14} className="lex-dropdown-icon" />
          </button>
        </div>
      </div>

      {/* Line Chart Area */}
      <div className="lex-chart-container">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="0"
              vertical={false}
              stroke="#161E2E"
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 11 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 11 }}
              tickFormatter={(value) => (value === 0 ? '0' : `${value}K`)}
              domain={[0, 150]}
              ticks={[0, 50, 100, 150]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111827',
                borderColor: '#1E293B',
                borderRadius: '8px',
                color: '#F8FAFC',
                fontSize: '12px',
              }}
            />
            {/* Cyan Line: Tokens */}
            <Line
              type="monotone"
              dataKey="tokens"
              stroke="#06B6D4"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#06B6D4' }}
            />
            {/* Purple Line: API Cost */}
            <Line
              type="monotone"
              dataKey="cost"
              stroke="#A855F7"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#A855F7' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Custom Legend */}
      <div className="lex-chart-legend">
        <div className="lex-legend-item">
          <span className="lex-legend-box cyan"></span>
          <span className="lex-legend-label">Tokens (Millions)</span>
        </div>
        <div className="lex-legend-item">
          <span className="lex-legend-box purple"></span>
          <span className="lex-legend-label">API Cost ($)</span>
        </div>
      </div>
    </div>
  );
}