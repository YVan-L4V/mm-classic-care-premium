import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { ProcessSection } from "@/components/process-section"
import { ResultsSection } from "@/components/results-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative">
      {/* Grain texture overlay */}
      <div className="grain-overlay" aria-hidden="true" />
      
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <ResultsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
