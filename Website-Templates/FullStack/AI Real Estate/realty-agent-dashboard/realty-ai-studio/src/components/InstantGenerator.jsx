import React from 'react'

export default function InstantGenerator() {
  return (
    <section className="generator-card">
      <div className="generator-info">
        <h3>
          Instant Listing Generator <span className="pro-tag">PRO</span>
        </h3>
        <p>
          Upload property photos and enter an address to generate a full marketing kit.
        </p>
      </div>

      <div className="dropzone">
        <div className="dropzone-content">
          <svg
            className="cloud-upload-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
            <path d="M12 12v9" />
            <path d="m16 16-4-4-4 4" />
          </svg>
          <p className="dropzone-text">
            Drag & drop property photos or click to browse
          </p>
          <input
            type="text"
            placeholder="Enter property address..."
            className="address-input"
          />
        </div>
      </div>

      <button className="btn-sparkle">
        <span className="sparkle-icon">✨</span> Generate Full Marketing Kit
      </button>
    </section>
  )
}