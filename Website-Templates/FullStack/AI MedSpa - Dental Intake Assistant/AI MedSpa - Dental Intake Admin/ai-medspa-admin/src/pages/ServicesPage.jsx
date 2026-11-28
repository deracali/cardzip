import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Edit2, Trash2, ChevronRight, 
  CheckCircle, Clock, Sparkles, Layers 
} from 'lucide-react';


const initialServices = [
  { id: 'SRV-101', name: 'Facial Contouring', category: 'Aesthetics', duration: '90 mins', price: '$2,000', aiConfidence: '96%', status: 'Active' },
  { id: 'SRV-102', name: 'Porcelain Veneers', category: 'Cosmetic Dentistry', duration: '120 mins', price: '$2,500', aiConfidence: '98%', status: 'Active' },
  { id: 'SRV-103', name: 'Botox Retouch', category: 'Injectables', duration: '30 mins', price: '$600', aiConfidence: '92%', status: 'Active' },
  { id: 'SRV-104', name: 'Invisalign Setup', category: 'Orthodontics', duration: '45 mins', price: '$3,500', aiConfidence: '88%', status: 'Active' },
  { id: 'SRV-105', name: 'Dermal Fillers', category: 'Injectables', duration: '45 mins', price: '$850', aiConfidence: '91%', status: 'Active' },
  { id: 'SRV-106', name: 'IPL Laser Resurfacing', category: 'Laser Care', duration: '60 mins', price: '$1,200', aiConfidence: '94%', status: 'Inactive' },
];

export default function ServicesPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredServices = initialServices.filter(srv => {
    const matchesSearch = srv.name.toLowerCase().includes(search.toLowerCase()) || srv.id.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || srv.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-wrapper">
      <header className="page-header">
        <div>
          <div className="breadcrumb">Catalog <ChevronRight size={12} /> Service Management</div>
          <h1 className="page-title">Clinical Services Catalog</h1>
          <p className="page-subtitle">Manage service pricing, duration, and AI diagnostic mapping rules</p>
        </div>
        <button className="btn-primary">
          <Plus size={15} /> Add New Service
        </button>
      </header>

      {/* Control Strip */}
      <div className="catalog-toolbar">
        <div className="search-input-box">
          <Search size={14} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search service name or ID..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
          />
        </div>

        <div className="category-filter-pills">
          {['All', 'Aesthetics', 'Cosmetic Dentistry', 'Injectables', 'Orthodontics', 'Laser Care'].map((cat) => (
            <button 
              key={cat} 
              className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid Cards */}
      <div className="services-cards-grid">
        {filteredServices.map((srv) => (
          <div key={srv.id} className="service-card">
            <div className="service-card-top">
              <span className="service-id">{srv.id}</span>
              <span className={`status-badge ${srv.status.toLowerCase()}`}>{srv.status}</span>
            </div>

            <h3 className="service-card-title">{srv.name}</h3>
            <span className="service-category-tag"><Layers size={11} /> {srv.category}</span>

            <div className="service-meta-details">
              <div className="meta-item">
                <Clock size={13} />
                <span>{srv.duration}</span>
              </div>
              <div className="meta-item">
                <Sparkles size={13} className="teal-text" />
                <span>AI Confidence: <strong>{srv.aiConfidence}</strong></span>
              </div>
            </div>

            <div className="service-card-footer">
              <div className="service-price">{srv.price}</div>
              <div className="card-actions">
                <button className="icon-btn"><Edit2 size={13} /></button>
                <button className="icon-btn red"><Trash2 size={13} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}