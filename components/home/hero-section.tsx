import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export function HeroSection() {
  return (
    <section className="hero-section relative h-[600px] flex items-center justify-center text-center text-white">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/engineers-at-work-construction-site.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
          Professional Engineering & Technical Solutions
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-balance">
          Expert HVAC, Plumbing, Interior Design & Construction Services
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="w-48 bg-accent hover:bg-accent/90 text-accent-foreground">
            Request Free Quote
          </Button>
          <Button size="lg" variant="secondary" className="w-48 bg-secondary hover:bg-secondary/90">
            <Phone className="w-5 h-5 mr-2" />
            Call Now
          </Button>
        </div>
      </div>
    </section>
  )
}
