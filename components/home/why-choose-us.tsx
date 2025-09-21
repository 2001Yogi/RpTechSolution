import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Clock, IndianRupee, CheckCircle } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Experience",
    description: "Years of industry expertise delivering exceptional results across all project types.",
  },
  {
    icon: CheckCircle,
    title: "Quality",
    description: "High-quality workmanship using premium materials and proven construction methods.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "Projects completed on schedule with efficient project management and planning.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Rates",
    description: "Competitive pricing without compromising on quality or service standards.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-16 bg-muted relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative z-10 bg-muted">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by hundreds of clients for our commitment to excellence and professional service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="text-center bg-background hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
