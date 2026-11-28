import React from 'react';

const steps = [
  { label: 'Upload', value: '0.8s', height: '22%' },
  { label: 'Vision Parse', value: '4.2s', height: '70%' },
  { label: 'LLM Generate', value: '6.0s', height: '100%' },
  { label: 'Format', value: '0.5s', height: '15%' },
  { label: 'Push', value: '1.2s', height: '30%' },
];

export default function PipelineLatencyChart() {
  return (
    <div className="latency-card">
      {/* Card Header */}
      <div className="latency-header">
        <h3 className="latency-title">Avg Image-to-Copy Latency (Seconds)</h3>
        <p className="latency-subtitle">Pipeline latency per SKU processing step</p>
      </div>

      {/* Bar Chart Section */}
      <div className="latency-chart-container">
        {steps.map((step, index) => (
          <div key={index} className="latency-bar-column">
            {/* Value Label */}
            <span className="bar-value">{step.value}</span>

            {/* Bar Track & Fill */}
            <div className="bar-wrapper">
              <div
                className="bar-fill"
                style={{ height: step.height }}
              />
            </div>

            {/* Step Name */}
            <span className="bar-label">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}