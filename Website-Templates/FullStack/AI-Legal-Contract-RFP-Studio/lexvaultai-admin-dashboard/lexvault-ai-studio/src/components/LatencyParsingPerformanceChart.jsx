import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';


const performanceData = [
  { category: 'Contract Analysis', searchLatency: 150, parsingTime: 108 },
  { category: 'RFP Extraction', searchLatency: 182, parsingTime: 140 },
  { category: 'Clause Matching', searchLatency: 118, parsingTime: 85 },
  { category: 'Compliance Check', searchLatency: 165, parsingTime: 122 },
  { category: 'Risk Assessment', searchLatency: 138, parsingTime: 95 },
];

export default function LatencyParsingPerformanceChart() {
  return (
    <div className="lex-perf-card">
      {/* Header */}
      <div className="lex-perf-header">
        <h3 className="lex-perf-title">
          Vector Search Latency & Parsing Performance
        </h3>
        <p className="lex-perf-subtitle">
          Comparison of search response (ms) vs text chunking pipelines (ms)
        </p>
      </div>

      {/* Bar Chart Canvas */}
      <div className="lex-perf-chart-container">
        <ResponsiveContainer width="100%" height={210}>
          <BarChart
            data={performanceData}
            margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            barGap={4}
          >
            <CartesianGrid
              strokeDasharray="0"
              vertical={false}
              stroke="#161E2E"
            />
            <XAxis
              dataKey="category"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 11 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 11 }}
              tickFormatter={(val) => (val === 0 ? '0' : `${val}ms`)}
              domain={[0, 200]}
              ticks={[0, 50, 100, 150, 200]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111827',
                borderColor: '#1E293B',
                borderRadius: '8px',
                color: '#F8FAFC',
                fontSize: '12px',
              }}
              formatter={(val) => [`${val} ms`]}
            />
            {/* Cyan Bar: Search Latency */}
            <Bar
              dataKey="searchLatency"
              fill="#06B6D4"
              radius={[3, 3, 0, 0]}
              maxBarSize={16}
            />
            {/* Purple Bar: Parsing Time */}
            <Bar
              dataKey="parsingTime"
              fill="#A855F7"
              radius={[3, 3, 0, 0]}
              maxBarSize={16}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="lex-perf-legend">
        <div className="lex-legend-item">
          <span className="lex-legend-box cyan"></span>
          <span className="lex-legend-label">Search Latency (ms)</span>
        </div>
        <div className="lex-legend-item">
          <span className="lex-legend-box purple"></span>
          <span className="lex-legend-label">Parsing Time (ms)</span>
        </div>
      </div>
    </div>
  );
}