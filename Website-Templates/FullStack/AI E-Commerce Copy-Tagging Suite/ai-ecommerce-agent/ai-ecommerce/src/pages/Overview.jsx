import React from 'react'
import StatsOverview from '../components/StatsOverview'
import ProductOptimizationCard from '../components/ProductOptimizationCard'
import ShopifySyncCard from '../components/ShopifySyncCard'
import RecentActivityCard from '../components/RecentActivityCard'

export default function Overview() {
  return (
    <div className="overview-container">
      <StatsOverview />

      <div className="dashboard-grid">
        <main className="main-content">
          <ProductOptimizationCard />
        </main>

        <aside className="sidebar-content">
          <ShopifySyncCard />
          <RecentActivityCard />
        </aside>
      </div>
    </div>
  )
}