import React, { useState } from 'react'
import {
  Sparkles,
  Wand2,
  Copy,
  Check,
  RefreshCw,
  Sliders,
  FileText,
  MessageSquare,
  Search,
  ChevronDown
} from 'lucide-react'

export default function AICopyStudioPage() {
  const [activeTab, setActiveTab] = useState('SEO Description')
  const [tone, setTone] = useState('Streetwear')
  const [copied, setCopied] = useState(false)
  const [generatedText, setGeneratedText] = useState(
    'Classic streetwear essential. This vintage denim jacket is cut from heavy-duty raw cotton denim with a perfectly faded washed blue patina. Features a relaxed fit boxy silhouette, authentic brass buttons, and robust dual chest pockets. Elevate your everyday layers with this curated 90s-inspired wardrobe staple. Built to last and wear with character.'
  )

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="copy-studio-container">
      {/* Header */}
      <div className="studio-header">
        <div>
          <h1 className="page-title">AI Copy Studio</h1>
          <p className="page-subtitle">Generate high-converting product descriptions, ad copy, and alt-text in seconds</p>
        </div>
        <div className="credit-badge">
          <Sparkles size={14} />
          <span>1,850 AI Credits Remaining</span>
        </div>
      </div>

      {/* Workspace Grid */}
      <div className="studio-grid">
        {/* Left Control Panel */}
        <div className="control-panel">
          <div className="panel-section">
            <label className="section-label">Select Product</label>
            <div className="product-select-box">
              <img
                src="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=150&auto=format&fit=crop&q=80"
                alt="Vintage Denim Jacket"
                className="select-thumb"
              />
              <div className="select-info">
                <span className="select-title">Vintage Denim Jacket</span>
                <span className="select-sku">SKU-4821</span>
              </div>
              <ChevronDown size={16} className="chevron-icon" />
            </div>
          </div>

          <div className="panel-section">
            <label className="section-label">Copy Type</label>
            <div className="tabs-list">
              {['SEO Description', 'Ad Copy', 'Alt-Text', 'Social Post'].map((type) => (
                <button
                  key={type}
                  className={`type-tab ${activeTab === type ? 'active' : ''}`}
                  onClick={() => setActiveTab(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="panel-section">
            <label className="section-label">Brand Voice & Tone</label>
            <div className="tone-grid">
              {['Streetwear', 'Minimalist', 'Luxury', 'Casual', 'Urgent'].map((t) => (
                <button
                  key={t}
                  className={`tone-chip ${tone === t ? 'active' : ''}`}
                  onClick={() => setTone(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="panel-section">
            <label className="section-label">Keywords to Include</label>
            <input
              type="text"
              className="studio-input"
              defaultValue="#vintage, #denim, #jacket, #retro"
            />
          </div>

          <button className="btn-generate">
            <Wand2 size={16} />
            <span>Generate Copy</span>
          </button>
        </div>

        {/* Right Output Area */}
        <div className="output-panel">
          <div className="output-header">
            <div className="output-title-group">
              <span className="output-label">Generated {activeTab}</span>
              <span className="score-badge">SEO Score: 94/100</span>
            </div>
            <div className="output-actions">
              <button className="icon-btn" onClick={() => {}} title="Regenerate">
                <RefreshCw size={15} />
              </button>
              <button className="icon-btn" onClick={handleCopy} title="Copy Code">
                {copied ? <Check size={15} className="text-success" /> : <Copy size={15} />}
              </button>
            </div>
          </div>

          <div className="output-body">
            <textarea
              className="output-textarea"
              value={generatedText}
              onChange={(e) => setGeneratedText(e.target.value)}
              rows={8}
            />
          </div>

          <div className="output-footer">
            <div className="stats-row">
              <span className="stat-item">Words: 52</span>
              <span className="stat-item">Characters: 341</span>
              <span className="stat-item">Tone Match: 98%</span>
            </div>
            <button className="btn-apply">
              Apply to Product
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}