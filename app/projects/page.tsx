import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProjectsHero } from "@/components/projects/projects-hero"
import { ProjectsGallery } from "@/components/projects/projects-gallery"
import { ClientTestimonials } from "@/components/projects/client-testimonials"

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <ProjectsHero />
        <ProjectsGallery />
        <ClientTestimonials />
      </main>
      <Footer />
    </div>
  )
}
