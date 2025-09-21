import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, User } from "lucide-react"

const projects = [
  {
    title: "Commercial HVAC Installation",
    category: "HVAC",
    location: "Mumbai Business District",
    client: "Tech Corp Solutions",
    duration: "3 months",
    description: "Complete HVAC system installation for a 50,000 sq ft office complex with energy-efficient solutions.",
    beforeImage: "/commercial-hvac-installation-office-building.jpg",
    afterImage: "/commercial-hvac-installation-office-building.jpg",
    testimonial:
      "Excellent work quality and timely completion. The HVAC system works perfectly and has reduced our energy costs significantly.",
  },
  {
    title: "Luxury Villa Interior Work",
    category: "Interior",
    location: "Pune Hills",
    client: "Mr. & Mrs. Sharma",
    duration: "2 months",
    description: "Complete interior renovation including gypsum ceiling, premium tiles, and luxury painting work.",
    beforeImage: "/luxury-villa-interior-gypsum-ceiling-tiles.jpg",
    afterImage: "/luxury-villa-interior-gypsum-ceiling-tiles.jpg",
    testimonial:
      "The transformation is amazing! The gypsum ceiling and tile work exceeded our expectations. Highly professional team.",
  },
  {
    title: "Industrial Plumbing Project",
    category: "Plumbing",
    location: "Aurangabad Industrial Area",
    client: "Manufacturing Industries Ltd",
    duration: "4 months",
    description:
      "Stainless steel piping system installation for a large manufacturing facility with specialized requirements.",
    beforeImage: "/industrial-stainless-steel-piping-manufacturing.jpg",
    afterImage: "/industrial-stainless-steel-piping-manufacturing.jpg",
    testimonial:
      "Professional execution of complex piping systems. The stainless steel work is top-notch and meets all industrial standards.",
  },
  {
    title: "Office Gypsum & Painting",
    category: "Interior",
    location: "Nashik IT Park",
    client: "Digital Solutions Pvt Ltd",
    duration: "1.5 months",
    description: "Modern office interior with gypsum false ceiling, partition walls, and contemporary painting work.",
    beforeImage: "/placeholder.svg?key=office1",
    afterImage: "/placeholder.svg?key=office2",
    testimonial:
      "The office looks fantastic! The gypsum work and painting have created a modern, professional environment for our team.",
  },
  {
    title: "Residential Plumbing Upgrade",
    category: "Plumbing",
    location: "Kolhapur Residential Complex",
    client: "Green Valley Apartments",
    duration: "2 months",
    description: "Complete plumbing system upgrade for a 100-unit residential complex with modern fixtures.",
    beforeImage: "/placeholder.svg?key=plumb1",
    afterImage: "/placeholder.svg?key=plumb2",
    testimonial:
      "Efficient and clean work. The new plumbing system has solved all our water pressure issues. Great job!",
  },
  {
    title: "Restaurant Kitchen Setup",
    category: "Commercial",
    location: "Solapur City Center",
    client: "Spice Garden Restaurant",
    duration: "1 month",
    description: "Complete commercial kitchen setup including stainless steel structures, plumbing, and HVAC systems.",
    beforeImage: "/placeholder.svg?key=kitchen1",
    afterImage: "/placeholder.svg?key=kitchen2",
    testimonial:
      "Perfect kitchen setup for our restaurant. The stainless steel work and ventilation system are excellent.",
  },
]

export function ProjectsGallery() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our portfolio of successful projects showcasing quality workmanship and client satisfaction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              {/* Project Image */}
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={project.afterImage || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-primary text-primary-foreground">
                    {project.category}
                  </Badge>
                </div>
              </div>

              {/* Project Details */}
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                {/* Project Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                    {project.location}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <User className="w-4 h-4 mr-2 flex-shrink-0" />
                    {project.client}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                    {project.duration}
                  </div>
                </div>

                {/* Client Testimonial */}
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground italic leading-relaxed">"{project.testimonial}"</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
