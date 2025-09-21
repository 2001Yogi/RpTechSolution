import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { ServicesGrid } from "@/components/home/services-grid"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { LeadCaptureForm } from "@/components/home/lead-capture-form"
import { ProjectsPreview } from "@/components/home/projects-preview"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ServicesGrid />
        <WhyChooseUs />
        <LeadCaptureForm />
        <ProjectsPreview />
      </main>
      <Footer />
    </div>
  )
}
