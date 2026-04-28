"use client"

import { Syringe, HeartPulse, HandHoldingHeart, ShieldCheck, Stethoscope, Activity, Users, ClipboardCheck } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const services = [
  {
    icon: Syringe,
    title: "Advanced Clinical Nursing",
    description: "Precision-driven medical interventions delivered with a gentle touch to ensure recovery and safety.",
  },
  {
    icon: HeartPulse,
    title: "Chronic Disease Management",
    description: "Long-term stability and quality of life through rigorous surveillance and tailored care plans.",
  },
  {
    icon: HandHoldingHeart,
    title: "Holistic Patient Support",
    description: "Preserving dignity through compassionate daily assistance and emotional support for a better life.",
  },
  {
    icon: Stethoscope,
    title: "Bespoke Care Plans",
    description: "Individualized healthcare strategies designed around your specific medical needs and lifestyle.",
  },
  {
    icon: Activity,
    title: "Critical Monitoring",
    description: "Real-time health surveillance and rapid response coordination for high-needs patients.",
  },
  {
    icon: ClipboardCheck,
    title: "CQC Compliant Care",
    description: "Adhering to the highest national standards of clinical excellence and patient safety.",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="relative py-32 md:py-40 px-6 lg:px-12">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-orb w-[500px] h-[500px] bg-[rgba(26,54,93,0.03)] top-20 -right-60 animate-float-medium" />
        <div className="floating-line w-[250px] h-px top-1/3 left-20 -rotate-12 opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header - Asymmetric */}
        <div className={`lg:ml-[5%] mb-20 max-w-2xl ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-navy text-sm font-medium uppercase tracking-couture-wide">Our Specialized Services</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-5 mb-7 tracking-couture text-balance text-navy">
            Bespoke Health Solutions
          </h2>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">
            We provide a sanctuary of clinical excellence, where medical precision meets compassionate care
            to ensure the highest quality of life for our patients.
          </p>
        </div>

        {/* Services Grid - Asymmetric layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative p-9 rounded-2xl glass-care gold-frame hover:border-navy/40 transition-all duration-700 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              } ${index % 2 === 1 ? 'lg:translate-y-8' : ''}`}
              style={{ animationDelay: `${0.1 + index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_center,rgba(26,54,93,0.08)_0%,transparent_70%)]" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-xl bg-navy/10 gold-frame flex items-center justify-center mb-7 group-hover:scale-105 group-hover:shadow-[0_0_40px_rgba(26,54,93,0.2)] transition-all duration-500">
                  <service.icon className="w-8 h-8 text-navy" />
                </div>

                <h3 className="font-serif text-xl font-semibold mb-4 text-foreground tracking-couture">
                  {service.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              {/* Corner accent */}
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-navy/30 group-hover:bg-navy/70 group-hover:shadow-[0_0_15px_rgba(26,54,93,0.6)] transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
