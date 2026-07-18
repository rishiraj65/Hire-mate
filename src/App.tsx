import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProductThesis from './components/ProductThesis'
import PracticeLoop from './components/PracticeLoop'
import InteractivePreview from './components/InteractivePreview'
import FeedbackExperience from './components/FeedbackExperience'
import BenchmarkSection from './components/BenchmarkSection'
import WhyHireMate from './components/WhyHireMate'
import CandidateInsights from './components/CandidateInsights'
import Pricing from './components/Pricing'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream text-obsidian selection:bg-klein selection:text-cream font-sans">
      <Navbar />
      <main>
        <HeroSection />
        <ProductThesis />
        <PracticeLoop />
        <InteractivePreview />
        <FeedbackExperience />
        <BenchmarkSection />
        <WhyHireMate />
        <CandidateInsights />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
