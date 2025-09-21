import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Patel",
    company: "Patel Industries",
    project: "Industrial HVAC Installation",
    rating: 5,
    testimonial:
      "RP Tech Solution delivered exceptional HVAC installation for our manufacturing facility. Their team was professional, punctual, and the quality of work exceeded our expectations. The system has been running flawlessly for over a year now.",
  },
  {
    name: "Priya Sharma",
    company: "Sharma Residency",
    project: "Complete Interior Work",
    rating: 5,
    testimonial:
      "Amazing transformation of our home! The gypsum ceiling work, tile installation, and painting were all done to perfection. The team was courteous and completed the work within the promised timeline. Highly recommended!",
  },
  {
    name: "Amit Kumar",
    company: "Kumar Constructions",
    project: "Commercial Plumbing",
    rating: 5,
    testimonial:
      "We've worked with RP Tech Solution on multiple commercial projects. Their plumbing and piping work is always top-notch. They understand complex requirements and deliver quality solutions on time and within budget.",
  },
  {
    name: "Sunita Desai",
    company: "Green Valley Apartments",
    project: "Residential Complex Upgrade",
    rating: 5,
    testimonial:
      "The entire plumbing system upgrade for our 100-unit complex was handled professionally. No disruption to residents, clean work, and excellent after-service support. Very satisfied with their service.",
  },
]

export function ClientTestimonials() {
  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients about their experience with RP Tech
            Solution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-background hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Quote className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <p className="text-muted-foreground leading-relaxed mb-4 italic">"{testimonial.testimonial}"</p>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Client Info */}
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                      <div className="text-xs text-primary mt-1">{testimonial.project}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
