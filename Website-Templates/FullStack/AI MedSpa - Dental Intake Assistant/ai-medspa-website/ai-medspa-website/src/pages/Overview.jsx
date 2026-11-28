import React from 'react'
import HeroSection from '../components/HeroSection'
import ServicesSection from '../components/ServicesSection'
import ApproachSection from '../components/ApproachSection'
import Footer from '../components/Footer'
import AIChatAssistantDrawer from '../components/AIChatAssistantDrawer'
import ReviewsSection from '../components/ReviewsSection'
import AboutUsSection from '../components/AboutUsSection'


export default function Overview() {
  return (
    <div className="overview-container">
    

      {/* Main Content Area */}
      <main className="overview-main-content">
        <HeroSection />
        <ServicesSection />
        <ApproachSection />
        <AboutUsSection />
        <ReviewsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Chat Assistant */}
      <AIChatAssistantDrawer />
    </div>
  )
}