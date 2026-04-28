"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, ShieldCheck } from "lucide-react"

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <<sectionsection className="relative min-h-screen flex items-center overflow-hidden px-6 lg:px-12">
      {/* Ambient healthcare orbs */}
      <<divdiv className="absolute inset-0 overflow-hidden pointer-events-none">
        <<divdiv className="floating-orb w-[600px] h-[600px] bg-[rgba(26,54,93,0.05)] -top-40 -right-40 animate-float-slow" />
        <<divdiv className="floating-orb w-[400px] h-[400px] bg-[rgba(212,175,55,0.03)] bottom-20 -left-40 animate-float-medium animation-delay-200" />
        <<divdiv className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1200px] h-[1000px] bg-[radial-gradient(ellipse,rgba(26,54,93,0.04)_0%,transparent_50%)] animate-pulse-glow" />
      </div>

      <<divdiv className="relative z-10 max-w-7xl mx-auto w-full">
        <<divdiv className="lg:ml-[8%] max-w-4xl">
          {/* Badge */}
          <<divdiv className="opacity-0 animate-fade-in-up inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-care mb-10 border-navy/20">
            <<ShieldShieldCheck className="w-4 h-4 text-navy" />
            <<spanspan className="text-sm text-navy font-medium tracking-couture-wide uppercase">CQC Registered Excellence</span>
          </div>

          {/* Headline */}
          <<hh1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-couture mb-10 leading-[1.02]">
            <<spanspan className="opacity-0 animate-fade-in-up animation-delay-100 block text-navy">Excellence in Nursing Care,</span>
            <<spanspan className="opacity-0 animate-fade-in-up animation-delay-200 block bg-gradient-to-r from-navy via-gold to-navy bg-clip-text text-transparent">
              Dedicated to Your Peace of Mind.
            </span>
          </h1>

          {/* Subheadline */}
          <<pp className="opacity-0 animate-fade-in-up animation-delay-300 text-lg md:text-xl text-muted-foreground max-w-xl mb-14 leading-relaxed font-light lg:ml-[5%]">
            Bespoke home healthcare services combining medical precision with unwavering compassion.
            We ensure your loved ones receive the highest standard of care, in the comfort and dignity of their own home.
          </p>

          {/* CTAs */}
          <<divdiv className="opacity-0 animate-fade-in-up animation-delay-400 flex flex-col sm:flex-row items-start gap-5 lg:ml-[5%]">
            <<ButtonButton
              onClick={scrollToContact}
              size="lg"
              className="btn-premium-care text-white font-semibold px-10 py-7 text-base tracking-wide group border-0"
            >
              Schedule a Consultation
              <<ArrowArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <<ButtonButton
              variant="outline"
              size="lg"
              className="glass-care text-navy hover:bg-navy/5 px-10 py-7 text-base tracking-wide transition-all duration-500 border-navy/20"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Our Services
            </Button>
          </div>
        </div>

        {/* Trust indicators */}
        <<divdiv className="opacity-0 animate-fade-in-up animation-delay-600 mt-24 lg:mt-32 lg:ml-auto lg:mr-[5%] lg:max-w-2xl">
          <<divdiv className="pt-10 border-t border-navy/10">
            <<pp className="text-sm text-muted-foreground mb-8 uppercase tracking-couture-wide font-light">Dedicated to the Kent Community</p>
            <<divdiv className="flex flex-wrap items-center gap-10 md:gap-12 opacity-60">
              {['Bexleyheath', 'Erith', 'Dartford', 'CQC Registered'].map((location, i) => (
                <<spanspan
                  key={location}
                  className={`text-lg md:text-xl font-serif text-navy tracking-couture opacity-0 animate-fade-in animation-delay-700`}
                  style={{ animationDelay: `${0.7 + i * 0.1}s`, animationFillMode: 'forwards' }}
                >
                  {location}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
