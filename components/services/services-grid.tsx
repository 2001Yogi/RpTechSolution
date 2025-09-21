import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wind, Wrench, Building, Sheet as Steel, Sofa, Layers, Hammer, Palette, Crown as Trowel } from "lucide-react"

const services = [
  {
    icon: Wind,
    title: "HVAC Installation & Maintenance",
    description:
      "Complete heating, ventilation, and air conditioning solutions including system design, installation, maintenance, and repair services for residential, commercial, and industrial properties.",
    features: [
      "System Design & Installation",
      "Preventive Maintenance",
      "Emergency Repairs",
      "Energy Efficiency Optimization",
    ],
  },
  {
    icon: Wrench,
    title: "Plumbing & Piping Solutions",
    description:
      "Professional plumbing and piping services covering water supply systems, drainage, sewage systems, and specialized piping for industrial applications.",
    features: ["Water Supply Systems", "Drainage Solutions", "Pipe Installation & Repair", "Industrial Piping"],
  },
  {
    icon: Building,
    title: "Civil Equipment Installation",
    description:
      "Expert installation of civil engineering equipment and infrastructure systems for construction projects, ensuring proper setup and optimal performance.",
    features: ["Equipment Setup", "Infrastructure Systems", "Site Preparation", "Quality Assurance"],
  },
  {
    icon: Steel,
    title: "Stainless Steel (SS) Structural Works",
    description:
      "Specialized stainless steel fabrication and installation services for structural applications, including custom designs and industrial-grade solutions.",
    features: ["Custom Fabrication", "Structural Installation", "Industrial Applications", "Corrosion Resistance"],
  },
  {
    icon: Sofa,
    title: "Furniture Jobs",
    description:
      "Professional furniture installation, assembly, and custom carpentry services for residential and commercial spaces, including built-in solutions.",
    features: ["Custom Carpentry", "Furniture Assembly", "Built-in Solutions", "Space Optimization"],
  },
  {
    icon: Layers,
    title: "Gypsum False Ceiling & Partition Works",
    description:
      "Modern gypsum false ceiling and partition solutions with contemporary designs, acoustic properties, and fire-resistant materials.",
    features: ["False Ceiling Design", "Partition Systems", "Acoustic Solutions", "Fire-Resistant Materials"],
  },
  {
    icon: Hammer,
    title: "Tiles & Flooring Work",
    description:
      "Expert tile installation and flooring services including ceramic, marble, granite, and specialized flooring solutions for all types of spaces.",
    features: ["Ceramic & Marble Tiles", "Granite Installation", "Specialized Flooring", "Surface Preparation"],
  },
  {
    icon: Palette,
    title: "Interior & Exterior Painting",
    description:
      "Professional painting services using premium quality paints and materials for both interior and exterior applications with long-lasting finishes.",
    features: ["Premium Quality Paints", "Interior Painting", "Exterior Painting", "Surface Treatment"],
  },
  {
    icon: Trowel,
    title: "Plaster & Finishing Work",
    description:
      "High-quality plastering and finishing services ensuring smooth, durable surfaces with proper preparation and application techniques.",
    features: ["Surface Preparation", "Smooth Finishing", "Durable Application", "Quality Materials"],
  },
]

export function ServicesGrid() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Complete Engineering Solutions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From HVAC systems to finishing work, we provide comprehensive services for all your construction and
            engineering needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="service-card-hover h-full border-2 border-transparent hover:border-primary/20 flex flex-col"
              >
                <CardHeader className="flex-grow">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-primary service-icon" />
                  </div>
                  <CardTitle className="text-xl hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                        >
                          <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant="outline"
                      className="w-full mt-4 bg-transparent hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105"
                    >
                      Get Quote
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
