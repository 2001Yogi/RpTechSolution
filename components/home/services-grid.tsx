import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wind, Wrench, Palette, Hammer, Layers } from "lucide-react"

const services = [
  {
    icon: Wind,
    title: "HVAC",
    description: "Complete heating, ventilation, and air conditioning solutions for all property types.",
  },
  {
    icon: Layers,
    title: "Gypsum",
    description: "Professional gypsum false ceiling and partition works with modern designs.",
  },
  {
    icon: Hammer,
    title: "Tiles",
    description: "Expert tile installation and flooring work for residential and commercial spaces.",
  },
  {
    icon: Palette,
    title: "Painting",
    description: "Interior and exterior painting services with premium quality materials.",
  },
  {
    icon: Wrench,
    title: "Plaster",
    description: "Professional plastering and finishing work for smooth, durable surfaces.",
  },
]

export function ServicesGrid() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional engineering and contracting services delivered with precision and quality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow duration-300 h-full flex flex-col"
              >
                <CardHeader className="flex-grow">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="mt-auto">
                  <CardDescription className="mb-4 text-sm leading-relaxed">{service.description}</CardDescription>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Get Estimate
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
