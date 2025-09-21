import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { CompanyDescription } from "@/components/about/company-description"
import { MissionVision } from "@/components/about/mission-vision"
import { WhyChooseUs } from "@/components/home/why-choose-us"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <AboutHero />
        <CompanyDescription />
        <MissionVision />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  )
}
