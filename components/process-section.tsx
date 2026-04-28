"use client"

import { useEffect, useRef, useState } from "react"

const steps = [
  {
    number: "01",
    title: "Initial Consultation",
    description: "A comprehensive assessment of the patient's medical history and specific home-care requirements.",
  },
  {
    number: "02",
    title: "Bespoke Care Plan",
    description: "Our experts craft a personalized healthcare strategy optimized for stability, comfort, and recovery.",
  },
  {
    number: "03",
    title: "Clinical Execution",
    description: "Implementation of precision care delivered by qualified nurses in the safety and dignity of your home.",
  },
  {
    number: "04",
    title: "Continuous Review",
    description: "Regular evaluations and adjustments to the care plan ensuring sustainable health and peace of mind.",
  },
]

export function ProcessSection() {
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
    <section id="process" ref={sectionRef} className="relative py-32 md:py-40 px-6 lg:px-12">
      {/* Abstract background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-orb w-[600px] h-[600px] bg-[rgba(26,54,93,0.03)] -bottom-40 -left-40 animate-float-slow" />
        <div className="floating-line w-[400px] h-px top-1/2 right-10 rotate-6 opacity-15" />
        <div className="floating-line w-[200px] h-px bottom-1/4 left-1/3 -rotate-45 opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header - Right aligned for asymmetry */}
        <div className={`lg:mr-[5%] lg:ml-auto mb-20 max-w-2xl lg:text-right ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-navy text-sm font-medium uppercase tracking-couture-wide">The Care Journey</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-5 mb-7 tracking-couture text-balance text-navy">
            The M&M Standard
          </h2>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">
            A structured approach to healthcare that eliminates stress and ensures seamless delivery of professional nursing.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection line with gradient glow */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px -translate-y-1/2">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-navy/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-navy/20 to-transparent blur-md" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative group ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.2 + index * 0.15}s`, animationFillMode: 'forwards' }}
              >
                {/* Step card */}
                <div className="relative p-9 rounded-2xl glass-care gold-frame hover:border-navy/40 transition-all duration-700 h-full">
                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_top,rgba(26,54,93,0.08)_0%,transparent_70%)]" />

                  <div className="relative z-10">
                    {/* Step number */}
                    <span className="font-serif text-7xl font-bold bg-gradient-to-b from-navy/40 to-navy/10 bg-clip-text text-transparent group-hover:from-navy/60 group-hover:to-navy/20 transition-all duration-500">
                      {step.number}
                    </span>

                    <h3 className="font-serif text-2xl font-semibold mt-5 mb-4 text-foreground tracking-couture">
                      {step.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Connector dot for desktop */}
                <div className="hidden lg:block absolute -bottom-4 left-1/2 -translate-x-1/2">
                  <div className="w-4 h-4 rounded-full bg-navy/40 border-2 border-black group-hover:bg-navy/80 group-hover:shadow-[0_0_20px_rgba(26,54,93,0.6)] transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
