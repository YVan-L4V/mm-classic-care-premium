"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, CheckCircle2, Mail, Phone, MapPin } from "lucide-react"

export function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 md:py-40 px-6 lg:px-12">
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-orb w-[500px] h-[500px] bg-[rgba(26,54,93,0.05)] -bottom-40 right-1/4 animate-float-medium" />
        <div className="floating-orb w-[300px] h-[300px] bg-[rgba(212,175,55,0.03)] top-20 -left-20 animate-float-slow animation-delay-300" />
        <div className="floating-line w-[350px] h-px top-1/3 right-10 rotate-12 opacity-15" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left Column - Content */}
          <div className={`lg:sticky lg:top-32 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="text-navy text-sm font-medium uppercase tracking-couture-wide">Get In Touch</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-5 mb-7 tracking-couture text-balance text-navy">
              Begin Your Journey to Better Care
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-14 font-light">
              Whether you require immediate assistance or are seeking a long-term healthcare
              strategy for a loved one, our expert team is here to guide you.
            </p>

            {/* Contact Info */}
            <div className="space-y-8">
              {[
                { icon: Mail, label: "Email", value: "contact@mmclassic.care" },
                { icon: Phone, label: "Phone", value: "+44 (0) XXX XXX XXXX" },
                { icon: MapPin, label: "Location", value: "Bexleyheath, Erith, Dartford" },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-5 group ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.2 + index * 0.1}s`, animationFillMode: 'forwards' }}
                >
                  <div className="w-14 h-14 rounded-xl glass-care gold-frame flex items-center justify-center group-hover:shadow-[0_0_30px_rgba(26,54,93,0.15)] transition-all duration-500">
                    <item.icon className="w-6 h-6 text-navy" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-light uppercase tracking-wider">{item.label}</p>
                    <p className="text-foreground font-medium tracking-wide">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative corner element */}
            <div className="hidden lg:block absolute -bottom-10 left-0 w-32 h-32 border-l border-b border-navy/20" />
          </div>

          {/* Right Column - Form */}
          <div className={`relative ${isVisible ? 'animate-fade-in-up animation-delay-200' : 'opacity-0'}`} style={{ animationFillMode: 'forwards' }}>
            {/* Form glow effect */}
            <div className="absolute -inset-6 bg-[radial-gradient(ellipse_at_center,rgba(26,54,93,0.08)_0%,transparent_60%)] blur-2xl pointer-events-none" />

            <div className="relative p-10 md:p-12 rounded-3xl glass-care gold-frame">
              {isSubmitted ? (
                <div className="relative z-10 text-center py-16">
                  <div className="w-20 h-20 rounded-full glass-care gold-frame flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(26,54,93,0.25)]">
                    <CheckCircle2 className="w-10 h-10 text-navy" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold mb-4 text-foreground tracking-couture">
                    Thank You
                  </h3>
                  <p className="text-muted-foreground font-light">
                    We&apos;ve received your inquiry. A member of our clinical team will reach out within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative z-10 space-y-7">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-3 tracking-wide">
                        First Name
                      </label>
                      <Input
                        id="firstName"
                        required
                        placeholder="John"
                        className="bg-white/40 border-navy/20 focus:border-navy/50 h-14 transition-all duration-300 focus:shadow-[0_0_20px_rgba(26,54,93,0.1)]"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-3 tracking-wide">
                        Last Name
                      </label>
                      <Input
                        id="lastName"
                        required
                        placeholder="Smith"
                        className="bg-white/40 border-navy/20 focus:border-navy/50 h-14 transition-all duration-300 focus:shadow-[0_0_20px_rgba(26,54,93,0.1)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-3 tracking-wide">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="bg-white/40 border-navy/20 focus:border-navy/50 h-14 transition-all duration-300 focus:shadow-[0_0_20px_rgba(26,54,93,0.1)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="business" className="block text-sm font-medium text-foreground mb-3 tracking-wide">
                      Patient's Name (Optional)
                    </label>
                    <Input
                      id="business"
                      placeholder="Patient name or relationship"
                      className="bg-white/40 border-navy/20 focus:border-navy/50 h-14 transition-all duration-300 focus:shadow-[0_0_20px_rgba(26,54,93,0.1)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-3 tracking-wide">
                      How can we help you?
                    </label>
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Please describe the care needs or questions you have..."
                      className="bg-white/40 border-navy/20 focus:border-navy/50 resize-none transition-all duration-300 focus:shadow-[0_0_20px_rgba(26,54,93,0.1)]"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full btn-premium-care text-white font-semibold h-16 text-base tracking-wide group border-0"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-3">
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      <>
                        Schedule a Consultation
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground font-light tracking-wide pt-2">
                    Your information is kept strictly confidential.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
