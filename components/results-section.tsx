"use client"

import { useEffect, useRef, useState } from "react"

const stats = [
  { value: "100%", label: "Clinical Compliance" },
  { value: "CQC", label: "Registered Excellence" },
  { value: "24/7", label: "Patient Monitoring" },
  { value: "Elite", label: "Nursing Standards" },
]

const testimonials = [
  {
    quote: "M&M Classic Care provided a level of professionalism we hadn't experienced before. The attention to detail and the warmth of the care restored our family's peace of mind.",
    author: "Eleanor Thompson",
    role: "Family Caregiver",
    result: "Exceptional Recovery",
  },
  {
    quote: "The bespoke approach to my father's chronic condition was a game-changer. They don't just treat the illness; they care for the person.",
    author: "Robert Sterling",
    role: "Patient's Son",
    result: "Sustained Stability",
  },
  {
    quote: "Professional, punctual, and profoundly compassionate. The gold standard for home nursing in the region.",
    author: "Margaret Vance",
    role: "Private Client",
    result: "Premium Experience",
  },
]

export function ResultsSection() {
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
    <section id="results" ref={sectionRef} className="relative py-32 md:py-40 px-6 lg:px-12">
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-orb w-[700px] h-[700px] bg-[rgba(26,54,93,0.04)] top-1/2 -translate-y-1/2 -right-80 animate-float-slow" />
        <div className="floating-line w-[300px] h-px top-1/4 left-10 rotate-12 opacity-15" />
        <div className="floating-line w-[180px] h-px bottom-1/3 right-1/4 -rotate-6 opacity-25" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-navy text-sm font-medium uppercase tracking-couture-wide">The Outcome</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-5 mb-7 tracking-couture text-balance text-navy">
            Proven Clinical Excellence
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Our commitment to the highest standards of care is reflected in the wellbeing of our patients
            and the serenity of their families.
          </p>
        </div>

        {/* Stats Grid - Staggered heights */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-28">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`relative p-7 md:p-9 rounded-2xl glass-care gold-frame text-center group hover:border-navy/40 transition-all duration-700 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              } ${index % 2 === 0 ? '' : 'lg:-translate-y-4'}`}
              style={{ animationDelay: `${0.1 + index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              {/* Inner glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_center,rgba(26,54,93,0.1)_0%,transparent_70%)]" />

              <div className="relative z-10">
                <div className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-navy via-gold to-navy bg-clip-text text-transparent mb-3 animate-shimmer">
                  {stat.value}
                </div>
                <p className="text-sm text-muted-foreground uppercase tracking-couture-wide font-light">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials - Asymmetric grid */}
        <div className="grid md:grid-cols-3 gap-7 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative p-9 rounded-2xl glass-care gold-frame group hover:border-navy/40 transition-all duration-700 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              } ${index === 1 ? 'md:-translate-y-6' : ''}`}
              style={{ animationDelay: `${0.4 + index * 0.15}s`, animationFillMode: 'forwards' }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_top,rgba(26,54,93,0.06)_0%,transparent_70%)]" />

              <div className="relative z-10">
                {/* Quote */}
                <div className="text-navy/40 text-6xl font-serif leading-none mb-5">&ldquo;</div>
                <p className="text-foreground leading-relaxed mb-7 font-light">
                  {testimonial.quote}
                </p>

                {/* Result badge */}
                <div className="inline-block px-4 py-1.5 rounded-full bg-navy/10 gold-frame text-navy text-sm font-medium mb-7 tracking-wide">
                  {testimonial.result}
                </div>

                {/* Author */}
                <div>
                  <p className="font-semibold text-foreground tracking-wide">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground font-light">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
