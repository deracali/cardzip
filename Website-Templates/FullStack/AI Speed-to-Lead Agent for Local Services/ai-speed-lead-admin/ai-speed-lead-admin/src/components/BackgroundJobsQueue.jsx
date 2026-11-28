import React from 'react';

const queuedJobs = [
  {
    id: 'Job #9022',
    name: 'Alt-Text Generation Block (45 SKUs)',
    status: 'Queued',
    statusClass: 'queued',
  },
  {
    id: 'Job #9023',
    name: 'Smart-Tagging Pipeline Execution (182 SKUs)',
    status: 'Paused',
    statusClass: 'paused',
  },
];

export default function BackgroundJobsQueue() {
  return (
    <div className="jobs-queue-card">
      <h3 className="jobs-queue-title">Background Jobs Queue</h3>

      {/* Active Batch Progress Box */}
      <div className="active-batch-box">
        <div className="batch-header">
          <div className="batch-name">
            <span className="batch-status-dot" />
            <span>Batch #9021 – 1,200 SKUs Indexing</span>
          </div>
          <span className="batch-percentage">98%</span>
        </div>

        <div className="batch-progress-track">
          <div className="batch-progress-fill" style={{ width: '98%' }} />
        </div>
      </div>

      {/* Sub-Jobs List */}
      <div className="sub-jobs-list">
        {queuedJobs.map((job, index) => (
          <div key={index} className="sub-job-item">
            <div className="job-meta">
              <span className="job-id">{job.id}</span>
              <span className="job-name">{job.name}</span>
            </div>
            <span className={`job-status ${job.statusClass}`}>{job.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}