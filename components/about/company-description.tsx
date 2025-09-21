import { Card, CardContent } from "@/components/ui/card"
import { Building, Users, Award, Wrench } from "lucide-react"

const stats = [
  {
    icon: Building,
    number: "500+",
    label: "Projects Completed",
  },
  {
    icon: Users,
    number: "50+",
    label: "Skilled Professionals",
  },
  {
    icon: Award,
    number: "10+",
    label: "Years Experience",
  },
  {
    icon: Wrench,
    number: "9",
    label: "Service Categories",
  },
]

export function CompanyDescription() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Company Description */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Engineering Excellence Since Day One
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                RP Tech Solution is a trusted engineering and contracting company providing end-to-end solutions for
                residential, commercial, and industrial projects. We specialize in HVAC, Plumbing, Piping, Civil
                Equipment Installation, Stainless Steel (SS) Structures, Furniture Jobs, Gypsum Works, Tiles, Painting,
                and Plastering.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                With a team of skilled professionals and years of expertise, we ensure projects are executed with
                precision, on time, and within budget. Our commitment to quality and customer satisfaction has made us a
                preferred choice for clients across various industries.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From concept to completion, we handle every aspect of your project with meticulous attention to detail,
                ensuring that the final result exceeds your expectations and stands the test of time.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
