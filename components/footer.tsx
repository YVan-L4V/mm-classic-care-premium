import { Linkedin, Twitter, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative py-20 px-6 lg:px-12 border-t border-navy/10">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-navy/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Logo */}
          <div className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl glass-care flex items-center justify-center group-hover:shadow-[0_0_25px_rgba(26,54,93,0.2)] transition-all duration-500">
              <span className="font-serif text-navy font-bold text-lg tracking-tight">M&M</span>
            </div>
            <span className="font-serif text-xl font-semibold text-foreground tracking-couture">
              Classic Care
            </span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground text-center tracking-couture-wide font-light">
            © {new Date().getFullYear()} M&M Classic Care. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            {[
              { icon: Linkedin, label: "LinkedIn" },
              { icon: Twitter, label: "Twitter" },
              { icon: Instagram, label: "Instagram" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                className="w-12 h-12 rounded-xl glass-care flex items-center justify-center text-muted-foreground hover:text-navy hover:shadow-[0_0_25px_rgba(26,54,93,0.2)] transition-all duration-500"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
