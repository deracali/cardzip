import React, { useState } from 'react'

const socialPosts = [
  {
    id: 1,
    property: '742 Evergreen Terrace',
    platform: 'Instagram',
    type: 'Reel Script & Caption',
    content: '✨ Modern luxury meets classic design! Step inside this stunning 4-bed oasis featuring high ceilings, a private pool, and designer finishes throughout. Perfect for entertaining or relaxed family living. 📲 Link in bio for virtual tour!',
    scheduledFor: 'Today, 4:00 PM',
    status: 'Scheduled',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    property: '1847 Oceanview Drive',
    platform: 'Facebook',
    type: 'Ad Carousel Copy',
    content: '🌊 Oceanfront living at its finest in Malibu. Enjoy panoramic Pacific views, a private infinity edge pool, and seamless indoor-outdoor living spaces. Direct beach access included.',
    scheduledFor: 'Tomorrow, 10:00 AM',
    status: 'Scheduled',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    property: '505 Park Avenue, Apt 4B',
    platform: 'LinkedIn',
    type: 'Market Update',
    content: 'Exclusive New Listing in Manhattan: High-floor condo offering natural light, full-service concierge, and updated modern kitchen. Ideal investment opportunity or city sanctuary.',
    scheduledFor: 'Draft',
    status: 'Draft',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80',
  },
]

export default function SocialStudio() {
  const [selectedPlatform, setSelectedPlatform] = useState('All')
  const [generatedCaption, setGeneratedCaption] = useState('')
  const [propertyInput, setPropertyInput] = useState('')
  const [toneInput, setToneInput] = useState('Luxury & Elegant')

  const handleGenerate = (e) => {
    e.preventDefault()
    if (!propertyInput) return
    setGeneratedCaption(
      `🏡 NEW LISTING: ${propertyInput}!\n\nThis incredible property offers unmatched comfort, modern architectural styling, and top-of-the-line amenities. Whether you're looking for peaceful relaxation or a place to entertain, this home has it all.\n\nDM for private showings or details! ✨`
    )
  }

  return (
    <div className="social-studio-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Social Content Studio</h1>
          <p className="page-subtitle">Generate, edit, and schedule AI social media campaigns for your properties.</p>
        </div>
        <button className="btn-sparkle">✨ Create Post with AI</button>
      </div>

      {/* Main Studio Grid */}
      <div className="social-studio-grid">
        {/* Left Column: AI Post Generator Box */}
        <div className="studio-card generator-panel">
          <div className="panel-header">
            <h3>AI Caption & Copy Writer</h3>
            <span className="pro-tag">PRO</span>
          </div>

          <form onSubmit={handleGenerate} className="studio-form">
            <div className="form-group">
              <label>Select Property or Address</label>
              <input
                type="text"
                placeholder="e.g. 742 Evergreen Terrace"
                value={propertyInput}
                onChange={(e) => setPropertyInput(e.target.value)}
                className="address-input"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Platform Target</label>
                <select className="studio-select">
                  <option>Instagram (Reel/Post)</option>
                  <option>Facebook Ad</option>
                  <option>LinkedIn Post</option>
                  <option>TikTok Script</option>
                </select>
              </div>

              <div className="form-group">
                <label>Brand Tone</label>
                <select
                  className="studio-select"
                  value={toneInput}
                  onChange={(e) => setToneInput(e.target.value)}
                >
                  <option>Luxury & Elegant</option>
                  <option>Energetic & Hype</option>
                  <option>Professional & Informative</option>
                  <option>Short & Casual</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-sparkle full-width">
              ✨ Generate Post Content
            </button>
          </form>

          {generatedCaption && (
            <div className="generated-result-box">
              <div className="result-header">
                <span>Generated Output</span>
                <button
                  type="button"
                  className="btn-secondary-sm"
                  onClick={() => navigator.clipboard.writeText(generatedCaption)}
                >
                  📋 Copy Text
                </button>
              </div>
              <p className="caption-text">{generatedCaption}</p>
            </div>
          )}
        </div>

        {/* Right Column: Scheduled Posts Feed */}
        <div className="scheduled-panel">
          <div className="panel-header">
            <h3>Social Campaign Feed</h3>
            <div className="filter-pills">
              {['All', 'Instagram', 'Facebook', 'LinkedIn'].map((plat) => (
                <button
                  key={plat}
                  className={`filter-pill ${selectedPlatform === plat ? 'active' : ''}`}
                  onClick={() => setSelectedPlatform(plat)}
                >
                  {plat}
                </button>
              ))}
            </div>
          </div>

          <div className="posts-stack">
            {socialPosts
              .filter((p) => selectedPlatform === 'All' || p.platform === selectedPlatform)
              .map((post) => (
                <div key={post.id} className="post-card">
                  <div
                    className="post-thumb"
                    style={{ backgroundImage: `url(${post.image})` }}
                  />
                  <div className="post-content">
                    <div className="post-header-row">
                      <span className="platform-tag">{post.platform}</span>
                      <span className={`status-tag ${post.status.toLowerCase()}`}>
                        {post.status}
                      </span>
                    </div>

                    <h4 className="post-property">{post.property}</h4>
                    <p className="post-text">{post.content}</p>

                    <div className="post-footer">
                      <span className="time-subtext">📅 {post.scheduledFor}</span>
                      <div className="post-actions">
                        <button className="btn-secondary-sm">Edit</button>
                        <button className="btn-primary-sm">Publish Now</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}