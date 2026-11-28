import React from 'react'
import StatsOverview from '../components/StatsOverview'
import InstantGenerator from '../components/InstantGenerator'
import RecentListings from '../components/RecentListings'
import ContentActivity from '../components/ContentActivity'

export default function Overview() {
  return (
    <>
      <StatsOverview />
      <InstantGenerator />
      <div className="dashboard-grid">
        <RecentListings />
        <ContentActivity />
      </div>
    </>
  )
}