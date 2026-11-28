import React from 'react'
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import ServicesSection from '../components/ServicesSection'
import HowItWorksSection from '../components/HowItWorksSection'
import TestimonialsSection from '../components/TestimonialsSection'
import FooterSection from '../components/FooterSection'
import DispatchChatWidget from '../components/DispatchChatWidget'


export default function Overview() {
  return (
    <div className="overview-container">
      {/* Main Content Area (Left Column) */}
      <div className="overview-main-content">
        <Header />
        <HeroSection />
        <ServicesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FooterSection />
      </div>

      {/* Side Dispatch Widget (Right Column) */}
      <aside className="overview-sidebar">
        <DispatchChatWidget />
      </aside>
    </div>
  )
}