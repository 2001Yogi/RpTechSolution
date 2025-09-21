import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const projects = [
  {
    title: "Commercial HVAC Installation",
    description: "Complete HVAC system for 50,000 sq ft office complex",
    image: "/commercial-hvac-installation-office-building.jpg",
  },
  {
    title: "Residential Interior Work",
    description: "Gypsum ceiling, tiles, and painting for luxury villa",
    image: "/luxury-villa-interior-gypsum-ceiling-tiles.jpg",
  },
  {
    title: "Industrial Plumbing Project",
    description: "Stainless steel piping system for manufacturing facility",
    image: "/industrial-stainless-steel-piping-manufacturing.jpg",
  },
]

export function ProjectsPreview() {
  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Recent Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Take a look at some of our completed projects showcasing our expertise and quality workmanship
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="/projects">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
