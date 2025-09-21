import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MessageCircle, MapPin, Clock, Users } from "lucide-react"

const contactMethods = [
  {
    icon: Phone,
    title: "Phone",
    details: "7574941798 | 7567405188",
    description: "Call us for immediate assistance",
    action: "Call Now",
    href: "tel:+917574941798",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    details: "7574941798",
    description: "Quick responses via WhatsApp",
    action: "Chat Now",
    href: "https://wa.me/917574941798",
  },
  {
    icon: Mail,
    title: "Email",
    details: "rpprojectservice@gmail.com | info1rptech@gmail.com",
    description: "Send us your project details",
    action: "Send Email",
    href: "mailto:rpprojectservice@gmail.com",
  },
]

const businessInfo = [
  {
    icon: MapPin,
    title: "Head Office",
    details: "GF, Fortune Gateway, Nr Channi Jakat Naka, Channi, Vadodara, Gujarat - 391740",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: "Mon - Sat: 9:00 AM - 7:00 PM\nSun: 10:00 AM - 5:00 PM",
  },
  {
    icon: Users,
    title: "Emergency Services",
    details: "24/7 Available for urgent repairs",
  },
]

export function ContactInfo() {
  return (
    <section className="py-16 bg-muted">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Contact Information</h2>
          <p className="text-lg text-muted-foreground">
            Multiple ways to reach us. Choose the most convenient option for you.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="space-y-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <Card key={index} className="bg-background hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{method.title}</h3>
                      <p className="text-foreground font-medium mb-1">{method.details}</p>
                      <p className="text-sm text-muted-foreground mb-3">{method.description}</p>
                      <Button size="sm" variant="outline" asChild>
                        <a href={method.href} target="_blank" rel="noopener noreferrer">
                          {method.action}
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Business Information */}
        <div className="space-y-6">
          {businessInfo.map((info, index) => {
            const Icon = info.icon
            return (
              <Card key={index} className="bg-background">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                      <p className="text-muted-foreground whitespace-pre-line">{info.details}</p>
                    </div>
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
